import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useSiteData } from "@/lib/site-data";

export type Lang = "fr" | "en";

export type Dict = Record<string, { fr: string; en: string }>;

export const DICTIONARY: Dict = {
  // Nav
  "nav.hotel": { fr: "L'Hôtel", en: "The Hotel" },
  "nav.rooms": { fr: "Chambres", en: "Rooms" },
  "nav.restaurants": { fr: "Restaurants", en: "Restaurants" },
  "nav.golf": { fr: "Golf 18 Trous", en: "18-Hole Golf" },
  "nav.experiences": { fr: "Expériences", en: "Experiences" },
  "nav.book": { fr: "Réserver", en: "Book" },
  "nav.tagline": { fr: "Madagascar · Est. 1930", en: "Madagascar · Est. 1930" },
  "hero.watch.video": { fr: "Voir la vidéo", en: "Watch the video" },

  // Home — Hero
  "home.kicker": { fr: "Hôtel 5 étoiles · Antananarivo", en: "5-star Hotel · Antananarivo" },
  "home.title.1": { fr: "Luxe, authenticité", en: "Luxury, authenticity" },
  "home.checkin": { fr: "Arrivée", en: "Check-in" },
  "home.checkout": { fr: "Départ", en: "Check-out" },
  "home.guests": { fr: "Hôtes", en: "Guests" },
  "home.adults": { fr: "2 Adultes", en: "2 Adults" },
  "home.date.in": { fr: "12 Juin 2026", en: "June 12, 2026" },
  "home.date.out": { fr: "18 Juin 2026", en: "June 18, 2026" },
  "home.check.availability": { fr: "Vérifier la disponibilité", en: "Check availability" },

  // Photo alt texts (SEO)
  "home.story.img1.alt": { fr: "Le Clubhouse du Golf du Rova face au green", en: "The Golf du Rova Clubhouse facing the green" },
  "home.story.img2.alt": { fr: "Drapeau du Golf du Rova au coucher du soleil", en: "Golf du Rova flag at sunset" },
  "golf.proshop.img.alt": { fr: "Pro Shop du Golf du Rova", en: "Golf du Rova Pro Shop" },
  "golf.practice.img.alt": { fr: "Terrasse Le Swing au practice", en: "Le Swing terrace at the driving range" },
  "golf.clubhouse.img.alt": { fr: "Le Clubhouse du Golf du Rova", en: "The Golf du Rova Clubhouse" },

  // Home — Story
  "home.story.kicker": { fr: "Histoire & Élégance", en: "History & Elegance" },
  "home.story.title.1": { fr: "Là où l'élégance", en: "Where elegance" },
  "home.story.title.2": { fr: "rencontre l'histoire", en: "meets history" },
  "home.story.p1": {
    fr: "Fondé en 1930, le Golf du Rova allie l'exception d'un hôtel 5 étoiles de luxe à un site historique unique, offrant une expérience de golf incomparable sur le premier et seul véritable parcours de 18 trous à Madagascar.",
    en: "Founded in 1930, Golf du Rova combines the excellence of a 5-star luxury hotel with a unique historic estate, offering an incomparable golf experience on Madagascar's first and only true 18-hole course.",
  },
  "home.story.p2": {
    fr: "Entre bois précieux, lin froissé et lumière des hauts plateaux, vivez une expérience intemporelle, à la croisée du raffinement et de l'âme malgache.",
    en: "Between precious woods, crumpled linen and the highland light, live a timeless experience at the crossroads of refinement and the Malagasy soul.",
  },
  "home.story.cta": { fr: "Découvrir notre héritage", en: "Discover our heritage" },

  // Home — Experiences
  "home.exp.title": { fr: "L'Art de Recevoir", en: "The Art of Hospitality" },
  "home.exp.suite.label": { fr: "Hébergement", en: "Accommodation" },
  "home.exp.suite.title": { fr: "Suite Premium", en: "Premium Suite" },
  "home.exp.suite.alt": { fr: "Suite Premium du Golf du Rova", en: "Premium Suite at Golf du Rova" },
  "home.exp.golf.alt": { fr: "Putting sur le parcours du Golf du Rova", en: "Putting on the Golf du Rova course" },
  "home.exp.spa.alt": { fr: "Instant de détente au Sanctuaire du Rova", en: "A relaxing moment at Rova Sanctuary" },
  "home.exp.golf.label": { fr: "Performance", en: "Performance" },
  "home.exp.golf.title": { fr: "Le 18 Trous Historique", en: "The Historic 18 Holes" },
  "home.exp.spa.label": { fr: "Bien-être", en: "Wellness" },
  "home.exp.spa.title": { fr: "Sanctuaire du Rova", en: "Rova Sanctuary" },

  // Events — official Le Palais content
  "events.meta.title": { fr: "Événements & Le Palais — Golf du Rova, Madagascar", en: "Events & Le Palais — Golf du Rova, Madagascar" },
  "events.meta.description": { fr: "Le Palais au Golf du Rova : salle de conférence et banquets jusqu’à 250 convives, événements professionnels et privés sur mesure à Madagascar.", en: "Le Palais at Golf du Rova: conferences and banquets for up to 250 guests, with bespoke professional and private events in Madagascar." },
  "events.kicker": { fr: "Golf du Rova · Événements", en: "Golf du Rova · Events" },
  "events.title": { fr: "Le Palais", en: "Le Palais" },
  "events.subtitle": { fr: "Salle de conférence et banquets", en: "Conference and banquet venue" },
  "events.intro": { fr: "Le Palais est une salle modulable au sein du Golf du Rova, pouvant accueillir jusqu’à 250 convives, dans un cadre enchanteur. Nous vous proposons une formule sur-mesure, adaptée à vos attentes, qu’il s’agisse d’un événement professionnel ou privé.", en: "Le Palais is a flexible venue within Golf du Rova, welcoming up to 250 guests in an enchanting setting. We offer a bespoke package tailored to your expectations, whether for a professional or private event." },
  "events.capacity": { fr: "Jusqu’à 250 convives", en: "Up to 250 guests" },
  "events.pro.title": { fr: "Événements professionnels", en: "Professional events" },
  "events.pro.p1": { fr: "Le Golf du Rova vous invite à organiser vos événements professionnels dans notre salle de conférence exclusive, Le Palais. Climatisée et équipée d’une sonorisation de haute qualité, elle constitue le cadre idéal pour vos séminaires, team-building, expositions ou conférences de presse.", en: "Golf du Rova invites you to host your professional events in our exclusive conference venue, Le Palais. Air-conditioned and equipped with high-quality sound, it is the ideal setting for seminars, team building, exhibitions or press conferences." },
  "events.pro.p2": { fr: "Nous vous offrons un équipement de pointe pour garantir le succès de vos réunions dans un environnement élégant et fonctionnel :", en: "We provide state-of-the-art equipment to ensure successful meetings in an elegant and functional environment:" },
  "events.wifi": { fr: "Connexion sans fil (Wi-Fi)", en: "Wireless connection (Wi-Fi)" },
  "events.flipchart": { fr: "Flipchart", en: "Flipchart" },
  "events.notepad": { fr: "Bloc-notes", en: "Notepads" },
  "events.lectern": { fr: "Pupitre", en: "Lectern" },
  "events.private.title": { fr: "Événements privés", en: "Private events" },
  "events.private.p1": { fr: "Le Golf du Rova Luxury Hotel est l’endroit idéal pour célébrer vos événements privés : cérémonies, dîners de gala ou mariages. Notre salle élégante peut accueillir jusqu’à 250 invités et dispose d’un balcon offrant une vue imprenable sur le domaine.", en: "Golf du Rova Luxury Hotel is the ideal place to celebrate your private events: ceremonies, gala dinners or weddings. Our elegant venue welcomes up to 250 guests and features a balcony with stunning views over the estate." },
  "events.private.p2": { fr: "Pour sublimer votre expérience, nous proposons une restauration sur-mesure préparée par nos chefs renommés, afin de rendre chaque moment exceptionnel et mémorable.", en: "To elevate your experience, we offer bespoke catering prepared by our renowned chefs, making every moment exceptional and memorable." },
  "events.hero.alt": { fr: "Le Palais du Golf du Rova aménagé pour un banquet", en: "Le Palais at Golf du Rova set for a banquet" },
  "events.pro.alt": { fr: "Salle de réunion du Golf du Rova", en: "Meeting room at Golf du Rova" },
  "events.private.alt": { fr: "Tables dressées pour une réception au Golf du Rova", en: "Tables set for a reception at Golf du Rova" },

  // Home — Golf
  "home.golf.kicker": { fr: "Parcours Signature", en: "Signature Course" },
  "home.golf.title.1": { fr: "Le seul", en: "The only" },
  "home.golf.title.2": { fr: "18 trous", en: "18 holes" },
  "home.golf.title.3": { fr: "de Madagascar.", en: "in Madagascar." },
  "home.golf.p": {
    fr: "Un tracé centenaire, dessiné dans la générosité des hauts plateaux. Chaque trou est un dialogue entre le geste, la lumière et la terre rouge.",
    en: "A century-old layout, drawn into the generosity of the highlands. Each hole is a dialogue between the swing, the light and the red earth.",
  },
  "home.stat.1": { fr: "Année de fondation", en: "Founding year" },
  "home.stat.2": { fr: "Trous d'exception", en: "Exceptional holes" },
  "home.stat.3": { fr: "Hôtel de luxe", en: "Luxury hotel" },
  "home.reviews.kicker": { fr: "Avis voyageurs", en: "Guest reviews" },
  "home.reviews.title.1": { fr: "Des séjours qui", en: "Stays worth" },
  "home.reviews.title.2": { fr: "restent en mémoire.", en: "remembering." },
  "home.reviews.google": { fr: "Voir les avis sur Google", en: "View reviews on Google" },
  "home.reviews.source": { fr: "Avis publié sur Booking.com", en: "Review published on Booking.com" },
  "home.review.location.mauritius": { fr: "Maurice", en: "Mauritius" },
  "home.review.location.madagascar": { fr: "Madagascar", en: "Madagascar" },
  "home.review.location.poland": { fr: "Pologne", en: "Poland" },
  "home.review.1": { fr: "L’emplacement était unique. La chambre était propre et spacieuse, et le lit était incroyable.", en: "The location was unique. The room was clean and spacious, and the bed was incredible." },
  "home.review.2": { fr: "J’ai été séduite par la qualité de l’emplacement de l’hôtel. C’était un séjour plus qu’agréable.", en: "I was charmed by the quality of the hotel’s setting. It was a truly enjoyable stay." },
  "home.review.3": { fr: "Belle chambre, belle propriété et personnel très aimable.", en: "Beautiful room, beautiful property and very friendly staff." },

  // Footer
  "footer.newsletter.title": { fr: "Restez informé", en: "Stay informed" },
  "footer.newsletter.p": {
    fr: "Recevez nos invitations exclusives et les actualités du Domaine du Rova directement dans votre boîte mail.",
    en: "Receive our exclusive invitations and news from Domaine du Rova directly in your inbox.",
  },
  "footer.email.placeholder": { fr: "VOTRE EMAIL", en: "YOUR EMAIL" },
  "footer.subscribe": { fr: "S'INSCRIRE", en: "SUBSCRIBE" },
  "footer.col.explore": { fr: "Exploration", en: "Explore" },
  "footer.col.services": { fr: "Services", en: "Services" },
  "footer.col.contact": { fr: "Contact", en: "Contact" },
  "footer.helicopter": { fr: "Hélicoptère", en: "Helicopter" },
  "footer.events": { fr: "Événements", en: "Events" },
  "footer.concierge": { fr: "Conciergerie", en: "Concierge" },
  "footer.rights": { fr: "© 2026 Héritage Malgache — Tous droits réservés", en: "© 2026 Malagasy Heritage — All rights reserved" },
  "footer.legal": { fr: "MENTIONS LÉGALES", en: "LEGAL" },
  "footer.privacy": { fr: "CONFIDENTIALITÉ", en: "PRIVACY" },
  "footer.back": { fr: "← Retour à l'accueil", en: "← Back to home" },
  "footer.copy.short": { fr: "© 2026 Golf du Rova — Héritage Malgache", en: "© 2026 Golf du Rova — Malagasy Heritage" },

  // Restaurants page
  "resto.kicker": { fr: "Tables & Lounges · Trois adresses", en: "Tables & Lounges · Three venues" },
  "resto.title.1": { fr: "Restaurants", en: "Restaurants" },
  "resto.title.2": { fr: "du Rova.", en: "of Rova." },
  "resto.intro.1": {
    fr: "Le Golf du Rova Luxury Hotel vous invite à un voyage culinaire unique à travers ses trois restaurants, chacun offrant une expérience gastronomique raffinée et mémorable.",
    en: "Golf du Rova Luxury Hotel invites you on a unique culinary journey across its three restaurants, each offering a refined and memorable gastronomic experience.",
  },
  "resto.intro.2": {
    fr: "Que vous recherchiez les arômes envoûtants de l'Asian Gourmet, les créations fusion de La Table du Rova, ou un instant de détente au The View Bar Lounge, chaque moment passé sera un plaisir pour vos sens — accueilli avec une qualité irréprochable et un service d'exception.",
    en: "Whether you seek the captivating aromas of Asian Gourmet, the fusion creations of La Table du Rova, or a moment of relaxation at The View Bar Lounge, every moment will be a pleasure for the senses — welcomed with impeccable quality and exceptional service.",
  },
  "resto.menu.cta": { fr: "Découvrez notre carte", en: "Discover our menu" },
  "resto.book.table": { fr: "Réserver une table", en: "Book a table" },
  "resto.chefs.kicker": { fr: "Les Mains de l'Excellence", en: "The Hands of Excellence" },
  "resto.chefs.title.1": { fr: "Rencontrez", en: "Meet" },
  "resto.chefs.title.2": { fr: "nos chefs.", en: "our chefs." },
  "resto.chef.role": { fr: "Chef Exécutif", en: "Executive Chef" },
  "resto.chef.p1": {
    fr: "Dimitrios Zervas est un chef malgacho-grec, reconnu pour sa cuisine fusion mêlant les saveurs méditerranéennes et les influences locales de Madagascar. Il a grandi dans un environnement où la cuisine était au cœur de la culture familiale, développant très tôt sa passion pour la gastronomie.",
    en: "Dimitrios Zervas is a Malagasy-Greek chef renowned for his fusion cuisine blending Mediterranean flavors with local Madagascar influences. He grew up in an environment where cooking was at the heart of family culture, developing his passion for gastronomy from an early age.",
  },
  "resto.chef.p2": {
    fr: "Après avoir perfectionné ses compétences dans des écoles culinaires prestigieuses, il s'installe à Madagascar, où il s'inspire des produits locaux et des traditions culinaires malgaches. Chef Zervas est connu pour sa capacité à allier la richesse des saveurs méditerranéennes avec les ingrédients uniques de Madagascar.",
    en: "After honing his skills in prestigious culinary schools, he settled in Madagascar, where he draws inspiration from local produce and Malagasy culinary traditions. Chef Zervas is known for his ability to combine the richness of Mediterranean flavors with Madagascar's unique ingredients.",
  },
  "resto.chef.p3": {
    fr: "Il valorise particulièrement les produits frais et de saison, en mettant l'accent sur la durabilité et la préservation des ressources locales. En plus de ses talents culinaires, il est également un mentor engagé, formant de jeunes chefs et partageant son expertise avec la nouvelle génération de la gastronomie malgache.",
    en: "He particularly values fresh, seasonal produce, with an emphasis on sustainability and the preservation of local resources. Beyond his culinary talents, he is also a dedicated mentor, training young chefs and sharing his expertise with the new generation of Malagasy gastronomy.",
  },
  "resto.cta.title.1": { fr: "Réservez votre", en: "Book your" },
  "resto.cta.title.2": { fr: "table d'exception.", en: "exceptional table." },
  "resto.cta.p": {
    fr: "Notre conciergerie se tient à votre disposition pour orchestrer chaque détail de votre expérience culinaire au Domaine du Rova.",
    en: "Our concierge is at your service to orchestrate every detail of your culinary experience at Domaine du Rova.",
  },
  "resto.modal.p": {
    fr: "La carte complète sera bientôt disponible en téléchargement. Notre équipe se tient à votre disposition pour vous renseigner sur nos suggestions et menus du moment.",
    en: "The full menu will soon be available for download. Our team is at your disposal to inform you about our current suggestions and menus.",
  },
  "common.close": { fr: "Fermer", en: "Close" },

  // Restaurant items
  "r.rova.name": { fr: "La Table du Rova", en: "La Table du Rova" },
  "r.rova.cat": { fr: "Gastronomique Fusion", en: "Gastronomic Fusion" },
  "r.rova.alt": { fr: "Salle gastronomique de La Table du Rova", en: "Gastronomic dining room at La Table du Rova" },
  "r.rova.p1": {
    fr: "À La Table du Rova, l'excellence gastronomique prend vie à travers une fusion harmonieuse de la richesse des saveurs malgaches et du raffinement de la cuisine européenne. Chaque création met en valeur les produits locaux d'exception, sublimés par des techniques modernes et des influences européennes revisitées avec une touche d'audace et de sophistication.",
    en: "At La Table du Rova, gastronomic excellence comes to life through a harmonious fusion of rich Malagasy flavors and the refinement of European cuisine. Each creation highlights exceptional local produce, elevated by modern techniques and European influences revisited with audacity and sophistication.",
  },
  "r.rova.p2": {
    fr: "Nos chefs, véritables artistes de la cuisine, vous invitent à découvrir un menu où tradition et innovation se rencontrent dans une symphonie de goûts uniques, offrant une expérience culinaire d'exception qui éveille les sens et enchante le palais.",
    en: "Our chefs, true culinary artists, invite you to discover a menu where tradition and innovation meet in a symphony of unique flavors, offering an exceptional culinary experience that awakens the senses and delights the palate.",
  },
  "r.rova.p3": {
    fr: "Laissez-vous séduire par un voyage gastronomique d'exception, où chaque plat devient un souvenir mémorable et chaque bouchée une célébration du luxe et du raffinement.",
    en: "Let yourself be charmed by an exceptional gastronomic journey, where each dish becomes a memorable souvenir and each bite a celebration of luxury and refinement.",
  },
  "r.asian.name": { fr: "Asian Gourmet", en: "Asian Gourmet" },
  "r.asian.cat": { fr: "L'excellence de la cuisine asiatique", en: "The excellence of Asian cuisine" },
  "r.asian.alt": { fr: "Plateau de sushis et teppanyaki à l'Asian Gourmet", en: "Sushi and teppanyaki platter at Asian Gourmet" },
  "r.asian.p1": {
    fr: "Sous la direction du Chef Gerlie, talentueux artisan des saveurs, Asian Gourmet vous invite à découvrir une cuisine asiatique raffinée, où chaque plat est une véritable œuvre d'art.",
    en: "Under the direction of Chef Gerlie, a talented artisan of flavors, Asian Gourmet invites you to discover refined Asian cuisine where each dish is a true work of art.",
  },
  "r.asian.p2": {
    fr: "Parfaite harmonie entre les épices subtiles, les textures délicates et la qualité exceptionnelle des ingrédients sélectionnés avec soin, chaque bouchée est un voyage sensoriel.",
    en: "A perfect harmony of subtle spices, delicate textures and the exceptional quality of carefully selected ingredients — every bite is a sensory journey.",
  },
  "r.asian.p3": {
    fr: "Laissez-vous envoûter par des créations minutieusement élaborées, des sushis exquis aux teppanyakis savamment exécutés, et explorez des saveurs authentiques venues de Thaïlande, du Japon, de Chine, de Singapour et de Malaisie.",
    en: "Be enchanted by meticulously crafted creations, from exquisite sushi to skillfully executed teppanyaki, and explore authentic flavors from Thailand, Japan, China, Singapore and Malaysia.",
  },
  "r.view.name": { fr: "The View Bar Lounge", en: "The View Bar Lounge" },
  "r.view.cat": { fr: "Snack Bar", en: "Snack Bar" },
  "r.view.alt": { fr: "Terrasse panoramique du View Bar Lounge au coucher du soleil", en: "Panoramic terrace of The View Bar Lounge at sunset" },
  "r.view.p1": {
    fr: "Offrez-vous une parenthèse de sérénité au The View Bar Lounge, notre lieu d'exception où la beauté du paysage rural malgache se mêle à une ambiance raffinée. Avec sa vue panoramique imprenable, ce bar-lounge est l'endroit idéal pour savourer un moment de détente, que ce soit autour d'un verre ou d'une pause gourmande.",
    en: "Treat yourself to a moment of serenity at The View Bar Lounge, our exceptional venue where the beauty of the Malagasy rural landscape meets a refined atmosphere. With its breathtaking panoramic view, this bar-lounge is the ideal place to enjoy a moment of relaxation, whether over a drink or a gourmet pause.",
  },
  "r.view.p2": {
    fr: "Notre sélection de snacks sophistiqués et de boissons exquises, servie dans un cadre chic et apaisant, vous permettra de vous relaxer en toute élégance. Que vous souhaitiez vous adonner à une petite gourmandise légère ou simplement profiter de l'horizon, The View Bar Lounge est l'adresse parfaite pour un instant de calme, de plaisir et de contemplation.",
    en: "Our selection of sophisticated snacks and exquisite drinks, served in a chic and soothing setting, will let you relax with elegance. Whether you want a light gourmet treat or simply to enjoy the horizon, The View Bar Lounge is the perfect address for a moment of calm, pleasure and contemplation.",
  },

  // Rooms page — official accommodation content
  "rooms.kicker": { fr: "Hébergement · Trois horizons", en: "Accommodation · Three horizons" },
  "rooms.title.1": { fr: "Chambres", en: "Rooms" },
  "rooms.title.2": { fr: "& Suites.", en: "& Suites." },
  "rooms.intro.1": {
    fr: "Choisissez la perspective qui accompagnera votre séjour : le parcours de golf, le massif rural ou la forêt.",
    en: "Choose the outlook that will accompany your stay: the golf course, the rural highlands or the forest.",
  },
  "rooms.intro.2": {
    fr: "Chaque chambre s’ouvre sur la nature et réunit les équipements essentiels à un séjour confortable au Golf du Rova Luxury Hotel.",
    en: "Every room opens onto nature and brings together the essentials for a comfortable stay at Golf du Rova Luxury Hotel.",
  },
  "rooms.hero.kicker": { fr: "Séjour d’exception · Antananarivo", en: "An exceptional stay · Antananarivo" },
  "rooms.section1.title": { fr: "Le charme de Madagascar, réinventé dans le luxe", en: "The charm of Madagascar, reimagined in luxury" },
  "rooms.section1.p1": { fr: "Les chambres du Golf du Rova Luxury Hotel reflètent l’essence même de notre établissement, où le raffinement du luxe se conjugue subtilement à l’authenticité locale.", en: "The rooms at Golf du Rova Luxury Hotel reflect the very essence of our establishment, where refined luxury blends subtly with local authenticity." },
  "rooms.section1.p2": { fr: "Imaginez-vous dans un écrin enchanteur, bercé par la sérénité de la nature environnante, loin de l’agitation du quotidien. Votre chambre, véritable refuge de paix et de raffinement, offre une élégance intemporelle et un confort absolu. Chaque détail, méticuleusement pensé, transforme votre séjour en une expérience de luxe inégalée.", en: "Imagine yourself in an enchanting haven, lulled by the serenity of the surrounding nature and far from the bustle of everyday life. Your room, a true refuge of peace and refinement, offers timeless elegance and absolute comfort. Every meticulously considered detail transforms your stay into an unparalleled luxury experience." },
  "rooms.section2.title": { fr: "Votre chambre : un choix sur mesure pour un confort absolu", en: "Your room: a tailored choice for absolute comfort" },
  "rooms.section2.p1": { fr: "Au Golf du Rova, chaque chambre est conçue pour répondre à vos attentes les plus raffinées. Les amateurs de golf se laisseront séduire par les chambres offrant une vue spectaculaire sur le parcours, en particulier le trou n° 18. Pour ceux en quête de tranquillité, des chambres donnant sur le lac serein ou les collines verdoyantes d’Ambohidratrimo offriront une expérience paisible et ressourçante.", en: "At Golf du Rova, every room is designed to meet your most refined expectations. Golf enthusiasts will be captivated by rooms offering spectacular course views, particularly over the 18th hole. For those seeking tranquillity, rooms overlooking the serene lake or the green hills of Ambohidratrimo offer a peaceful and restorative experience." },
  "rooms.section2.p2": { fr: "Afin d’assurer un confort sur mesure, vous aurez également la possibilité de choisir une chambre avec ou sans douche extérieure, selon vos préférences personnelles.", en: "For truly tailored comfort, you may also choose a room with or without an outdoor shower, according to your personal preference." },
  "rooms.views.kicker": { fr: "Trois perspectives · Une même sérénité", en: "Three perspectives · The same serenity" },
  "rooms.views.title": { fr: "Diverses vues depuis le balcon", en: "A choice of views from your balcony" },
  "rooms.section1.alt": { fr: "Chambre élégante du Golf du Rova ouverte sur la nature", en: "Elegant Golf du Rova room opening onto nature" },
  "rooms.section2.alt": { fr: "Détails raffinés d’une chambre du Golf du Rova", en: "Refined details in a Golf du Rova room" },
  "rooms.spec.surface": { fr: "Surface", en: "Surface" },
  "rooms.spec.capacity": { fr: "Capacité", en: "Capacity" },
  "rooms.spec.view": { fr: "Vue", en: "View" },
  "rooms.details.cta": { fr: "Détails & équipements", en: "Details & amenities" },
  "rooms.book": { fr: "Réserver cette chambre", en: "Book this room" },
  "rooms.art.kicker": { fr: "L'Art du Détail", en: "The Art of Detail" },
  "rooms.art.title.1": { fr: "Une attention", en: "Care given" },
  "rooms.art.title.2": { fr: "à chaque geste.", en: "to every gesture." },
  "rooms.art.p1": {
    fr: "Marbre de Carrare, robinetterie en laiton brossé, draps en lin lavé tissés à Antananarivo : chaque matériau est choisi pour sa noblesse et sa capacité à bien vieillir, à raconter le temps qui passe.",
    en: "Carrara marble, brushed brass fittings, washed linen sheets woven in Antananarivo: each material is chosen for its nobility and its ability to age beautifully, to tell of passing time.",
  },
  "rooms.art.p2": {
    fr: "Notre majordomerie veille discrètement à chaque détail — du réveil parfumé au turn-down service du soir — pour que votre séjour relève moins de l'hôtellerie que de la résidence privée.",
    en: "Our butler service discreetly attends to every detail — from the scented wake-up to the evening turn-down service — so that your stay feels less like a hotel and more like a private residence.",
  },
  "rooms.feat.1": { fr: "— Linge de maison européen", en: "— European household linen" },
  "rooms.feat.2": { fr: "— Produits de bain signature", en: "— Signature bath products" },
  "rooms.feat.3": { fr: "— Climatisation silencieuse", en: "— Silent air conditioning" },
  "rooms.feat.4": { fr: "— Wi-Fi très haut débit", en: "— High-speed Wi-Fi" },
  "rooms.feat.5": { fr: "— Coffre-fort biométrique", en: "— Biometric safe" },
  "rooms.feat.6": { fr: "— Service d'étage 24h/24", en: "— 24-hour room service" },
  "rooms.cta.kicker": { fr: "Conciergerie privée", en: "Private concierge" },
  "rooms.cta.title.1": { fr: "Composez votre", en: "Compose your" },
  "rooms.cta.title.2": { fr: "séjour sur-mesure.", en: "bespoke stay." },
  "rooms.cta.p": {
    fr: "Notre équipe orchestre chaque détail — transferts hélicoptère, parcours de golf, soins spa et tables d'exception — pour vous offrir un séjour à votre image.",
    en: "Our team orchestrates every detail — helicopter transfers, golf rounds, spa treatments and exceptional dining — to offer you a stay that mirrors who you are.",
  },
  "rooms.modal.p": {
    fr: "Une option avec douche extérieure est disponible sur demande.",
    en: "An outdoor shower option is available on request.",
  },
  "rooms.modal.title.1": { fr: "Aménagements", en: "Room" },
  "rooms.modal.title.2": { fr: "des chambres", en: "amenities" },
  "rooms.amenity.terrace": { fr: "Terrasse ou balcon privé", en: "Private terrace or balcony" },
  "rooms.amenity.dressing": { fr: "Dressing", en: "Dressing area" },
  "rooms.amenity.ac": { fr: "Climatisation", en: "Air conditioning" },
  "rooms.amenity.safe": { fr: "Coffre-fort", en: "Safe" },
  "rooms.amenity.wifi": { fr: "Wi-Fi gratuit", en: "Complimentary Wi-Fi" },
  "rooms.amenity.phone": { fr: "Téléphone avec numérotation directe internationale", en: "Telephone with international direct dialling" },
  "rooms.amenity.shower": { fr: "Salle d’eau avec douche et toilettes séparées", en: "Shower room with separate shower and toilet" },
  "rooms.amenity.tv": { fr: "Télévision à écran plat", en: "Flat-screen television" },
  "rooms.amenity.coffee": { fr: "Thé & Café", en: "Tea & coffee" },
  "rooms.amenity.minibar": { fr: "Mini-bar", en: "Minibar" },

  // Official room views
  "rm.golf.name": { fr: "Vue sur le parcours de golf", en: "Golf course view" },
  "rm.golf.cat": { fr: "Perspective sur le trou n° 18", en: "View of the 18th hole" },
  "rm.golf.alt": { fr: "Chambre ouverte sur le parcours de golf du Rova", en: "Room overlooking the Golf du Rova course" },
  "rm.golf.desc": { fr: "Offrez-vous une vue imprenable sur le majestueux parcours de golf, où l’horizon verdoyant se mêle à l’élégance des fairways. Perspective unique sur le trou n° 18.", en: "Indulge in breathtaking views of the majestic golf course, where the lush horizon blends with the elegance of the fairways. A unique perspective of the 18th hole." },
  "rm.rural.name": { fr: "Vue sur le massif rural", en: "Rural highlands view" },
  "rm.rural.cat": { fr: "Panorama des hauts plateaux", en: "Highlands panorama" },
  "rm.rural.alt": { fr: "Chambre avec vue sur le massif rural malgache", en: "Room overlooking the Malagasy rural highlands" },
  "rm.rural.desc": { fr: "Imprégnez-vous de la beauté sauvage environnante. Un panorama à couper le souffle sur le paysage qui se dresse majestueusement à l’horizon.", en: "Immerse yourself in the surrounding wild beauty. A breathtaking panorama of the landscape standing majestically on the horizon." },
  "rm.forest.name": { fr: "Vue sur la forêt", en: "Forest view" },
  "rm.forest.cat": { fr: "Au plus près de la nature", en: "Close to nature" },
  "rm.forest.alt": { fr: "Chambre ouverte sur la forêt verdoyante", en: "Room opening onto the green forest" },
  "rm.forest.desc": { fr: "Plongez dans un environnement paisible et verdoyant. Entouré par la richesse de la nature, vous serez bercé par les murmures de la forêt et le chant des oiseaux.", en: "Immerse yourself in a peaceful and green environment. Surrounded by nature’s richness, you’ll be lulled by the whispers of the forest and the songs of the birds." },

  // Golf page
  "golf.kicker": { fr: "Parcours d'exception · 18 trous · Par 72", en: "Exceptional course · 18 holes · Par 72" },
  "golf.title.1": { fr: "L'authentique", en: "The authentic" },
  "golf.title.2": { fr: "parcours 18 trous.", en: "18-hole course." },
  "golf.intro.1": {
    fr: "Le parcours du Golf du Rova est une véritable institution à Madagascar. Créé en 1930, il est le seul véritable parcours 18 trous de la Grande Île, et sans conteste le plus beau.",
    en: "Golf du Rova's course is a true Madagascar institution. Founded in 1930, it is the only true 18-hole course on the Grande Île — and unmistakably the finest.",
  },
  "golf.intro.2": {
    fr: "Oasis verdoyante hors du temps, son décor poétique offre une escapade à 30 minutes seulement de la capitale. Pour s'enrichir encore plus, le parcours s'intègre désormais à un complexe hôtelier 5 étoiles.",
    en: "A timeless green oasis, its poetic setting offers an escape just 30 minutes from the capital. The course is now woven into a five-star hotel estate.",
  },
  "golf.cta.book": { fr: "Réserver maintenant", en: "Book now" },
  "golf.proshop.kicker": { fr: "Pro Shop", en: "Pro Shop" },
  "golf.proshop.title.1": { fr: "Un Pro Shop", en: "A Pro Shop" },
  "golf.proshop.title.2": { fr: "à la hauteur de vos exigences.", en: "that meets your demands." },
  "golf.proshop.p1": {
    fr: "Que vous soyez golfeur débutant ou aguerri, le Pro Shop du Golf du Rova répond à toutes vos attentes en matière d'équipement.",
    en: "Whether you are a beginner or a seasoned golfer, the Pro Shop at Golf du Rova meets every equipment need.",
  },
  "golf.proshop.p2": {
    fr: "Nous proposons une sélection exigeante de produits pour hommes, femmes et enfants — clubs, sacs, chaussures, vêtements, accessoires — pour vous offrir un swing parfait dans une élégance intemporelle.",
    en: "We offer a curated selection for men, women and children — clubs, bags, shoes, apparel, accessories — to elevate your swing with timeless elegance.",
  },
  "golf.swing.kicker": { fr: "Le Swing", en: "Le Swing" },
  "golf.swing.title.1": { fr: "Une escale raffinée", en: "A refined pause" },
  "golf.swing.title.2": { fr: "au cœur du practice.", en: "at the heart of the range." },
  "golf.swing.p1": {
    fr: "Idéalement situé au centre du practice, Le Swing vous invite à une pause alliant simplicité et élégance.",
    en: "Set right in the centre of the practice range, Le Swing invites you to a pause that pairs simplicity and elegance.",
  },
  "golf.swing.p2": {
    fr: "Dédié aux joueurs en quête de fraîcheur et de plénitude, cet espace propose une large sélection de boissons. Chaque gorgée vous accompagne naturellement, tout en restant concentré sur votre jeu.",
    en: "Made for players seeking freshness and focus, the lounge offers a generous drink selection — every sip keeps you grounded in your game.",
  },
  "golf.club.kicker": { fr: "Le Club", en: "The Club" },
  "golf.club.title.1": { fr: "Un parcours d'exception", en: "A course of distinction" },
  "golf.club.title.2": { fr: "au cœur de l'excellence.", en: "at the heart of excellence." },
  "golf.club.p1": {
    fr: "Depuis toujours, le Golf du Rova est une escale unique pour les passionnés de golf, qu'ils soient débutants ou joueurs aguerris. C'est ici que vous toucherez des yeux les plus fameux fairways, lorsque chaque trou est une fenêtre ouverte sur le fairway légendaire.",
    en: "Since its founding, Golf du Rova has been a singular destination for golf lovers — beginners and seasoned players alike. Here, your eyes graze the most celebrated fairways, where every hole frames a view onto the legendary green.",
  },
  "golf.club.p2": {
    fr: "Un parcours unique, alliant beauté naturelle et défis techniques, où l'art de bien tenir le club et l'expérience golfique s'élèvent ensemble.",
    en: "A singular course, blending natural beauty with technical challenge, where craft and golfing experience rise together.",
  },
  "golf.club.cta": { fr: "Visiter le site du Rova Golf Club", en: "Visit the Rova Golf Club site" },
  "golf.gallery.title": { fr: "Galerie photos", en: "Photo gallery" },
  "golf.gallery.1.alt": { fr: "Drapeau au coucher du soleil", en: "Flag at sunset" },
  "golf.gallery.2.alt": { fr: "Entraînement au putting", en: "Putting practice" },
  "golf.gallery.3.alt": { fr: "Swing sur le fairway", en: "Swing on the fairway" },
  "golf.gallery.4.alt": { fr: "Coup de départ sur les collines", en: "Tee shot over the hills" },
  "golf.gallery.5.alt": { fr: "Sortie de bunker", en: "Bunker shot" },
  "golf.gallery.6.alt": { fr: "Voiturettes sous les arbres", en: "Carts under the trees" },
  "golf.gallery.7.alt": { fr: "Compétition au Golf du Rova", en: "Competition at Golf du Rova" },
  "golf.gallery.8.alt": { fr: "Green n° 9", en: "Green no. 9" },
  "golf.gallery.9.alt": { fr: "Lecture du green", en: "Reading the green" },
  "golf.gallery.10.alt": { fr: "Au départ avec son caddie", en: "At the tee with the caddie" },
  "golf.gallery.kicker": { fr: "Instantanés du parcours", en: "Course moments" },
  "golf.gallery.open": { fr: "Ouvrir la photo", en: "Open photo" },
  "golf.gallery.close": { fr: "Fermer la galerie", en: "Close gallery" },
  "golf.gallery.previous": { fr: "Photo précédente", en: "Previous photo" },
  "golf.gallery.next": { fr: "Photo suivante", en: "Next photo" },
  "golf.cta.title.1": { fr: "Réservez votre", en: "Book your" },
  "golf.cta.title.2": { fr: "tee-time d'exception.", en: "exceptional tee-time." },
  "golf.cta.p": {
    fr: "Notre conciergerie sportive coordonne caddies, voiturettes et leçons privées pour transformer chaque visite en souvenir mémorable.",
    en: "Our sports concierge coordinates caddies, carts and private lessons so every visit becomes a memorable one.",
  },
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string }>({
  lang: "fr",
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang") as Lang | null;
      if (saved === "fr" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  const site = useSiteData();
  const t = (key: string) => {
    const override = site?.content.find((c) => c.key === key);
    if (override && override[lang]) return override[lang];
    const entry = DICTIONARY[key];
    if (!entry) return key;
    return entry[lang];
  };

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function getFrenchCopy(key: string) {
  return DICTIONARY[key]?.fr ?? key;
}

export function useT() {
  return useContext(LangContext);
}

export function LangSwitcher() {
  const { lang, setLang } = useT();
  return (
    <div className="hidden sm:flex items-center gap-1 text-[10px] uppercase tracking-[0.25em] font-mono">
      <button
        onClick={() => setLang("fr")}
        className={`px-1 transition-colors ${lang === "fr" ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}
        aria-label="Français"
      >
        FR
      </button>
      <span className="text-muted-foreground/50">/</span>
      <button
        onClick={() => setLang("en")}
        className={`px-1 transition-colors ${lang === "en" ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
