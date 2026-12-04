import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Save, Expand } from "lucide-react";
import { toast } from "sonner";
import { GOLF_GALLERY } from "@/lib/golf-gallery";
import { useSiteData, siteDataQuery } from "@/lib/site-data";
import { supabase } from "@/integrations/supabase/client";
import { BilingualField, ImageField } from "@/components/admin-fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/admin/galerie")({
  head: () => ({ meta: [{ title: "Galerie golf — Administration Golf du Rova" }, { name: "description", content: "Gestion des photos et textes alternatifs de la galerie golf." }, { property: "og:title", content: "Galerie golf — Golf du Rova" }, { property: "og:description", content: "Administration de la galerie du parcours." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: GalleryAdmin,
});
function GalleryAdmin() {
  return <div className="max-w-6xl"><h1 className="font-display text-4xl mb-2">Galerie du golf</h1><p className="text-muted-foreground text-sm mb-8">10 photos du parcours · Textes alternatifs français / anglais</p><div className="grid xl:grid-cols-2 gap-5">{GOLF_GALLERY.map((photo, i) => <GalleryPhoto key={i} photo={photo} index={i} />)}</div></div>;
}
function GalleryPhoto({ photo, index }: { photo: typeof GOLF_GALLERY[number]; index: number }) {
  const data = useSiteData();
  const key = `golf.gallery.${index + 1}`;
  const savedUrl = data?.images.find((r) => r.key === key)?.url || photo.src;
  const savedAlt = data?.content.find((r) => r.key === key + ".alt") || { fr: photo.fr, en: photo.en };
  const [draftUrl, setDraftUrl] = useState<string>();
  const [draftAlt, setDraftAlt] = useState<{ fr: string; en: string }>();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const qc = useQueryClient();
  const url = draftUrl ?? savedUrl;
  const alt = draftAlt ?? savedAlt;
  const save = async () => {
    setBusy(true);
    try {
      const image = await supabase.from("site_images").upsert({ key, url });
      if (image.error) throw image.error;
      const text = await supabase.from("site_content").upsert({ key: key + ".alt", fr: alt.fr, en: alt.en });
      if (text.error) throw text.error;
      await qc.invalidateQueries({ queryKey: siteDataQuery.queryKey });
      setDraftUrl(undefined); setDraftAlt(undefined);
      toast.success("Photo et textes enregistrés sur le site");
    } catch { toast.error("Impossible d’enregistrer la photo"); } finally { setBusy(false); }
  };
  return <article className="border border-border bg-background p-5 space-y-5"><div className="flex justify-between items-center"><h2 className="font-display text-xl">Photo {String(index + 1).padStart(2, "0")}</h2><Button size="icon" variant="ghost" aria-label={`Agrandir la photo ${index + 1}`} title="Agrandir" onClick={() => setOpen(true)}><Expand className="size-4" /></Button></div><ImageField label="Photo" value={url} onChange={setDraftUrl} /><BilingualField label="Texte alternatif / légende (SEO)" fr={alt.fr} en={alt.en} onChange={setDraftAlt} /><Button disabled={busy} onClick={save}><Save className="size-4" /> Enregistrer</Button><Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-w-4xl"><DialogTitle>{alt.fr}</DialogTitle><img src={url} alt={alt.fr} className="w-full max-h-[70vh] object-contain" /></DialogContent></Dialog></article>;
}