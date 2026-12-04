CREATE TABLE public.visitor_events (
 id uuid PRIMARY KEY,
 visit_id uuid NOT NULL,
 event_type text NOT NULL CHECK(event_type IN ('page_view','booking_click')),
 path text NOT NULL CHECK(path IN ('/','/golf','/chambres','/restaurants','/evenements','/reservation')),
 device text NOT NULL CHECK(device IN ('desktop','mobile','tablet')),
 browser text NOT NULL,
 os text NOT NULL,
 referrer text NOT NULL DEFAULT '',
 country text NOT NULL DEFAULT '',
 latitude double precision,
 longitude double precision,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.visitor_events TO authenticated;
GRANT ALL ON public.visitor_events TO service_role;
ALTER TABLE public.visitor_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read visitor statistics" ON public.visitor_events FOR SELECT TO authenticated USING(public.is_staff(auth.uid()));
CREATE INDEX visitor_events_date ON public.visitor_events(created_at);
CREATE OR REPLACE FUNCTION public.visitor_report(_from timestamptz, _to timestamptz)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE report jsonb;
BEGIN
 IF NOT public.is_staff(auth.uid()) THEN RAISE EXCEPTION 'Forbidden'; END IF;
 IF _to <= _from OR _to - _from > interval '367 days' THEN RAISE EXCEPTION 'Invalid period'; END IF;
 WITH events AS (SELECT * FROM public.visitor_events WHERE created_at >= _from AND created_at < _to),
 views AS (SELECT * FROM events WHERE event_type = 'page_view'),
 daily AS (SELECT to_char(created_at AT TIME ZONE 'UTC','YYYY-MM-DD') AS day,count(*) AS views,count(DISTINCT visit_id) AS visits FROM views GROUP BY day),
 devices AS (SELECT device AS label,count(*) AS count FROM views GROUP BY device),
 browsers AS (SELECT browser AS label,count(*) AS count FROM views GROUP BY browser),
 systems AS (SELECT os AS label,count(*) AS count FROM views GROUP BY os),
 pages AS (SELECT path AS label,count(*) AS count FROM views GROUP BY path),
 sources AS (SELECT referrer AS label,count(*) AS count FROM views GROUP BY referrer),
 countries AS (SELECT country AS label,count(*) AS count,avg(latitude) AS latitude,avg(longitude) AS longitude FROM views GROUP BY country)
 SELECT jsonb_build_object(
 'views',(SELECT count(*) FROM views),
 'visits',(SELECT count(DISTINCT visit_id) FROM views),
 'bookingClicks',(SELECT count(*) FROM events WHERE event_type='booking_click'),
 'daily',COALESCE((SELECT jsonb_agg(d ORDER BY day) FROM daily d),'[]'::jsonb),
 'devices',COALESCE((SELECT jsonb_agg(d ORDER BY count DESC) FROM devices d),'[]'::jsonb),
 'browsers',COALESCE((SELECT jsonb_agg(d ORDER BY count DESC) FROM browsers d),'[]'::jsonb),
 'systems',COALESCE((SELECT jsonb_agg(d ORDER BY count DESC) FROM systems d),'[]'::jsonb),
 'pages',COALESCE((SELECT jsonb_agg(d ORDER BY count DESC) FROM pages d),'[]'::jsonb),
 'sources',COALESCE((SELECT jsonb_agg(d ORDER BY count DESC) FROM sources d),'[]'::jsonb),
 'countries',COALESCE((SELECT jsonb_agg(d ORDER BY count DESC) FROM countries d),'[]'::jsonb)
 ) INTO report;
 RETURN report;
END $$;
REVOKE ALL ON FUNCTION public.visitor_report(timestamptz,timestamptz) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.visitor_report(timestamptz,timestamptz) TO authenticated;