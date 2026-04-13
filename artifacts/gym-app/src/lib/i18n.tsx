import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "fr";

const translations = {
  en: {
    brand: { name: "12 Round", tagline: "Train Like a Champion" },
    nav: {
      home: "Home", services: "Services", coach: "Coach",
      contact: "Contact", admin: "Admin", joinNow: "Join Now", bookSession: "Book Session",
    },
    hero: {
      badge: "Elite Boxing Academy",
      line1: "Master the Art of",
      line2: "BOXING",
      line3: "With 12 Round",
      desc: "Join the 12 Round community and transform your fighting skills. Our expert boxing coaches and personalized programs are designed to help you achieve your goals and exceed your limits.",
      cta1: "Start Training",
      cta2: "Explore Programs",
      badges: [
        { value: "+1300", label: "Members" },
        { value: "+80", label: "Coaches" },
        { value: "+1000", label: "Classes" },
        { value: "+15", label: "Champions" },
      ],
    },
    stats: [
      { value: 96, suffix: "%", label: "Client Satisfaction", sub: "Members love their results" },
      { value: 5, suffix: "+", label: "Years of Excellence", sub: "Proven boxing methodology" },
      { value: 800, suffix: "+", label: "Active Members", sub: "Our fighting community" },
      { value: 7, suffix: "/7", label: "Days Open", sub: "Always training" },
    ],
    services: {
      badge: "Training Programs",
      title: "Pick Your",
      highlight: "Discipline",
      desc: "Access all of our boxing disciplines and choose the path that matches your ambitions.",
      items: [
        { title: "BEGINNER BOXING", sub: "Start from the ground up", desc: "Learn the fundamentals: stance, footwork, guard, jab, and cross. Perfect for complete beginners ready to begin their boxing journey." },
        { title: "TECHNICAL BOXING", sub: "Sharpen your craft", desc: "Advanced combinations, defensive drills, ring IQ and movement patterns for fighters looking to elevate their game." },
        { title: "SPARRING & RING WORK", sub: "Test yourself under pressure", desc: "Controlled sparring sessions with partners matched to your level. Build confidence and fight experience safely." },
        { title: "CONDITIONING", sub: "Build a fighter's body", desc: "Boxing-specific strength, explosive conditioning and endurance training to give you the stamina to go the distance." },
      ],
      learnMore: "Learn More",
    },
    coachTeaser: {
      badge: "Meet the Trainer",
      title: "Built Inside",
      highlight: "The Ring",
      p1: "\"Boxing is not just a sport. It's a discipline that forges character, sharpens the mind, and sculpts the body. Every session you show up to is a round won against the weaker version of yourself.\"",
      p2: "With over a decade of elite boxing and coaching experience, our head trainer brings professional fight methodology to every member of 12 Round — whether you're stepping into a gym for the first time or preparing for competition.",
      stats: [{ v: "12+", l: "Years Exp." }, { v: "50+", l: "Fighters Trained" }],
      cta: "Meet the Coach",
    },
    testimonials: {
      badge: "Real Results",
      title: "What Our",
      highlight: "Fighters Say",
      sub: "Real members. Real transformations. Real 12 Rounds.",
      items: [
        { name: "Sarah J.", role: "Amateur Boxer", text: "12 Round rebuilt my confidence and my technique. In 6 months I went from zero to competing. This is the real deal.", rating: 5 },
        { name: "David M.", role: "Member", text: "I was out of shape and intimidated. The coaching here is brilliant — tailored, patient, and incredibly effective.", rating: 5 },
        { name: "Elena R.", role: "Competitive Boxer", text: "Elite coaching, serious environment, zero noise. If you want to train like a real fighter, this is the only place.", rating: 5 },
      ],
    },
    plans: {
      badge: "Membership Plans",
      title: "Choose Your",
      highlight: "Corner",
      desc: "Select the plan that fits your boxing journey. Our coaches guide you every round of the way.",
      monthly: "Monthly",
      annually: "Annually",
      savings: "-17%",
      currency: "€",
      period_mo: "mo",
      packageLabel: "Package",
      getStarted: "Get Started",
      mostPopular: "Most Popular",
      items: {
        monthly: [
          { name: "Contender", price: 59, desc: "Start your boxing journey with fundamentals and unlimited class access.", features: ["Unlimited group classes", "Beginner & intermediate sessions", "Bag work access", "Progress tracking", "Nutrition guidance"] },
          { name: "Champion", price: 99, desc: "Train like a champion with dedicated coaching and advanced programming.", features: ["Everything in Contender", "4 personal sessions/month", "Advanced technique coaching", "Weekly check-ins", "Priority booking", "Video analysis"], highlight: true },
          { name: "Elite", price: 149, desc: "The complete fighter experience — unlimited personal coaching and competition prep.", features: ["Everything in Champion", "Unlimited personal training", "Competition preparation", "Strength & conditioning", "Exclusive fighter events", "24/7 coach access"] },
        ],
        annually: [
          { name: "Contender", price: 49, desc: "Start your boxing journey with fundamentals and unlimited class access.", features: ["Unlimited group classes", "Beginner & intermediate sessions", "Bag work access", "Progress tracking", "Nutrition guidance"] },
          { name: "Champion", price: 82, desc: "Train like a champion with dedicated coaching and advanced programming.", features: ["Everything in Contender", "4 personal sessions/month", "Advanced technique coaching", "Weekly check-ins", "Priority booking", "Video analysis"], highlight: true },
          { name: "Elite", price: 124, desc: "The complete fighter experience — unlimited personal coaching and competition prep.", features: ["Everything in Champion", "Unlimited personal training", "Competition preparation", "Strength & conditioning", "Exclusive fighter events", "24/7 coach access"] },
        ],
      },
    },
    cta: {
      title: "Ready to Go",
      titleHighlight: "12 Rounds?",
      desc: "Stop making excuses. Start making progress. Join today or book a session with our coach.",
      btn1: "Start Inscription",
      btn2: "Book a Session",
    },
    inscription: {
      badge: "New Member Registration",
      title: "Join the",
      highlight: "Gym",
      desc: "Complete the form below to begin your boxing journey.",
      name: "Full Name",
      phone: "Phone",
      email: "Email",
      emailOptional: "(optional)",
      goal: "Primary Goal",
      goals: [
        { value: "weight_loss", label: "Weight Loss", desc: "Burn fat, get lean", icon: "🔥" },
        { value: "muscle_gain", label: "Strength", desc: "Power & conditioning", icon: "💪" },
        { value: "endurance", label: "Endurance", desc: "Go the distance", icon: "🥊" },
        { value: "flexibility", label: "Technique", desc: "Skill & movement", icon: "🎯" },
        { value: "general_fitness", label: "General Fitness", desc: "Overall performance", icon: "⚡" },
      ],
      submit: "Submit Registration",
      submitting: "Processing...",
      successTitle: "Welcome to 12 Round",
      successDesc: "Your registration has been received. Our team will contact you shortly to finalize your membership.",
      backHome: "Back to Home",
    },
    reservation: {
      badge: "Book a Session",
      title: "Lock Your",
      highlight: "Round",
      desc: "Personal coaching or group class — secure your spot on the canvas.",
      name: "Name",
      phone: "Phone",
      sessionType: "Session Type",
      types: [
        { value: "personal", label: "Personal Training", desc: "1-on-1 with your coach", icon: "🎯" },
        { value: "group", label: "Group Class", desc: "Train with the squad", icon: "🥊" },
      ],
      goal: "Session Goal",
      goals: [
        { value: "weight_loss", label: "Weight Loss", desc: "Burn fat, get lean", icon: "🔥" },
        { value: "boxing", label: "Boxing", desc: "Technique & sparring", icon: "🥊" },
        { value: "muscle_building", label: "Muscle Building", desc: "Bodybuilding & strength", icon: "💪" },
        { value: "addiction_recovery", label: "Addiction Recovery", desc: "Fitness for recovery", icon: "🛡️" },
        { value: "other", label: "Other", desc: "Custom goal", icon: "✏️" },
      ],
      customGoal: "Describe your goal",
      date: "Date",
      time: "Time",
      pickDate: "Pick a date",
      selectTime: "Select time",
      submit: "Confirm Booking",
      checking: "Checking availability...",
      errorTitle: "Slot Unavailable",
      successTitle: "Session Confirmed",
      successDesc: "Your slot is reserved. Show up 10 minutes early. Bring your gloves. Bring effort.",
      backHome: "Back to Home",
    },

    services_page: {
      badge: "Training Programs",
      title: "Pick Your",
      highlight: "Protocol",
      desc: "Whether you need the focus of private coaching or the energy of group training — we have the perfect program.",
      services: [
        {
          title: "Personal Boxing", subtitle: "The 1-on-1 Experience",
          price: "85", period: "per session",
          desc: "Fully personalized boxing coaching tailored to your level, goals, and style. The fastest path to real improvement.",
          features: ["Complete boxing assessment", "Custom technique program", "Mitts, bag & sparring work", "Nutritional advice", "Direct coach access"],
        },
        {
          title: "Group Classes", subtitle: "Train Together, Rise Together",
          price: "99", period: "per month",
          desc: "High-energy group boxing classes that develop fitness, technique, and competitive spirit in a community environment.",
          features: ["Unlimited monthly classes", "All levels welcome", "Pad & bag combinations", "Monthly fitness tests", "Community sparring nights"],
          popular: true,
        },
      ],
      book: "Book a Session",
      join: "Join Now",
      openGymTitle: "Open Gym Access",
      openGymDesc: "Just want to work the bags on your own schedule? Open gym memberships are available after completing your induction session.",
      openGymCta: "Contact us for details",
    },
    coach_page: {
      badge: "Head Coach",
      role: "Head Boxing Coach",
      quote: "\"Boxing is the most honest sport in the world. You can't hide in the ring. Every session is a test of who you really are — and who you're becoming.\"",
      p1: "My coaching philosophy is built on three pillars: technique, mindset, and conditioning. I don't just teach punches — I teach how to think, move, and compete like a boxer.",
      p2: "Whether you're stepping into a gym for the first time or preparing for your next fight, my approach is the same: disciplined, structured, and relentless in pursuit of your peak.",
      p3: "Expect honest feedback. Expect hard sessions. And expect real, measurable results.",
      stats: [{ v: "12+", l: "Years Coaching" }, { v: "50+", l: "Fighters Built" }, { v: "3x", l: "Regional Title" }],
      protocol: "The Method",
      credentials: "Credentials",
      certs: [
        "AIBA Level 3 Boxing Coach",
        "GB Boxing Certified Trainer",
        "Former Amateur Champion (72kg)",
        "Strength & Conditioning Specialist",
        "First Aid & Fight Medicine Certified",
      ],
      expertise: [
        {
          title: "Boxing",
          desc: "Elite boxing technique from stance to knockout power. From beginner fundamentals to championship sparring.",
          icon: "🥊"
        },
        {
          title: "Weight Loss",
          desc: "High-intensity boxing circuits designed for maximum fat burn while building athletic conditioning.",
          icon: "🔥"
        },
        {
          title: "Muscle Building",
          desc: "Bodybuilding programs enhanced with boxing explosivity training for functional muscle mass.",
          icon: "💪"
        },
        {
          title: "Addiction Recovery",
          desc: "Fitness protocols for addiction recovery using boxing's discipline to rebuild body and mind.",
          icon: "🛡️"
        }
      ],
      cta: "Book with the Coach",
      readyTitle: "Ready to Train?",
      readyDesc: "Limited personal coaching slots available. Secure yours before they're gone.",
    },

    contact_page: {
      badge: "Get in Touch",
      title: "Make",
      highlight: "Contact",
      desc: "No excuses. Reach out and secure your place in London's most dedicated boxing gym.",
      phone: "Phone", email: "Email", location: "Location", hours: "Hours",
      phoneVal: "+44 20 0000 0000",
      emailVal: "info@12roundboxing.com",
      locationVal: "12 Champion Street, East London\nE1 4QP, United Kingdom",
      hoursVal: "Mon–Fri: 06:00 – 22:00\nSat–Sun: 08:00 – 18:00",
      mapTitle: "12 Round HQ",
      mapSub: "East London Boxing Gym",
      mapCta: "Open in Google Maps",
      whatsapp: "Message on WhatsApp",
    },
    payment_page: {
      title: "Secure Payment",
      subtitle: "Complete your booking",
      desc: "Review your selection and complete payment to confirm.",
      service: "Service",
      details: "Details",
      total: "Total",
      currency: "€",
      payButton: "Pay Securely",
      paying: "Processing payment...",
      success: "Payment Successful!",
      backHome: "Back to Home",
      gymInscription: "Gym Inscription",
      sessionBooking: "Session Booking",
    },
    footer: {
      desc: "London's premier boxing academy. Elite coaching, real results, championship mindset.",
      quickLinks: "Quick Links",
      joinUs: "Join Us",
      membership: "Membership",
      bookSession: "Book a Session",
      rights: "All rights reserved.",
      tagline: "Train Like a Champion",
    },
  },


  fr: {
    brand: { name: "12 Round", tagline: "Entraîne-toi comme un Champion" },
    nav: {
      home: "Accueil", services: "Services", coach: "Coach",
      contact: "Contact", admin: "Admin", joinNow: "S'inscrire", bookSession: "Réserver",
    },
    hero: {
      badge: "Académie de Boxe d'Élite",
      line1: "Maîtrisez l'Art de la",
      line2: "BOXE",
      line3: "Avec 12 Round",
      desc: "Rejoignez la communauté 12 Round et transformez vos compétences. Nos coachs experts et programmes personnalisés sont conçus pour vous aider à atteindre vos objectifs.",
      cta1: "Commencer",
      cta2: "Voir les Programmes",
      badges: [
        { value: "+1300", label: "Membres" },
        { value: "+80", label: "Coachs" },
        { value: "+1000", label: "Cours" },
        { value: "+15", label: "Champions" },
      ],
    },
    stats: [
      { value: 96, suffix: "%", label: "Satisfaction Client", sub: "Nos membres adorent leurs résultats" },
      { value: 5, suffix: "+", label: "Années d'Excellence", sub: "Méthodologie de boxe éprouvée" },
      { value: 800, suffix: "+", label: "Membres Actifs", sub: "Notre communauté de boxeurs" },
      { value: 7, suffix: "/7", label: "Jours Ouverts", sub: "Toujours en entraînement" },
    ],
    services: {
      badge: "Programmes d'Entraînement",
      title: "Choisissez Votre",
      highlight: "Discipline",
      desc: "Accédez à toutes nos disciplines de boxe et choisissez la voie qui correspond à vos ambitions.",
      items: [
        { title: "BOXE DÉBUTANT", sub: "Repartez de zéro", desc: "Apprenez les fondamentaux : garde, jeu de jambes, jab, direct. Parfait pour les débutants prêts à commencer leur aventure." },
        { title: "BOXE TECHNIQUE", sub: "Affûtez votre jeu", desc: "Combinaisons avancées, exercices défensifs et intelligence tactique pour les boxeurs souhaitant progresser." },
        { title: "SPARRING & RING", sub: "Testez-vous sous pression", desc: "Sessions de sparring contrôlées avec des partenaires de votre niveau pour développer votre confiance." },
        { title: "CONDITIONNEMENT", sub: "Forgez votre corps", desc: "Force, explosivité et endurance spécifiques à la boxe pour aller la distance jusqu'au dernier round." },
      ],
      learnMore: "En savoir plus",
    },
    coachTeaser: {
      badge: "Rencontrez le Coach",
      title: "Forgé dans",
      highlight: "le Ring",
      p1: "« La boxe n'est pas qu'un sport. C'est une discipline qui forge le caractère, aiguise l'esprit et sculpte le corps. Chaque séance est un round gagné contre la version plus faible de vous-même. »",
      p2: "Avec plus d'une décennie d'expérience en boxe et en coaching d'élite, notre entraîneur principal apporte une méthodologie de combat professionnelle à chaque membre de 12 Round.",
      stats: [{ v: "12+", l: "Ans Exp." }, { v: "50+", l: "Boxeurs Formés" }],
      cta: "Rencontrer le Coach",
    },
    testimonials: {
      badge: "Résultats Réels",
      title: "Ce que disent nos",
      highlight: "Fighters",
      sub: "De vrais membres. De vraies transformations. 12 vrais rounds.",
      items: [
        { name: "Sarah J.", role: "Boxeuse Amateur", text: "12 Round a reconstruit ma confiance et ma technique. En 6 mois je suis passée de zéro à la compétition. C'est du sérieux.", rating: 5 },
        { name: "David M.", role: "Membre", text: "J'étais hors de forme et intimidé. Le coaching ici est brillant — adapté, patient et incroyablement efficace.", rating: 5 },
        { name: "Elena R.", role: "Boxeuse Compétitrice", text: "Coaching d'élite, environnement sérieux, zéro bruit. Si vous voulez vous entraîner comme un vrai boxeur, c'est ici.", rating: 5 },
      ],
    },
    plans: {
      badge: "Plans d'Adhésion",
      title: "Choisissez Votre",
      highlight: "Camp",
      desc: "Choisissez le plan qui convient à votre parcours. Nos coachs vous guident à chaque round.",
      monthly: "Mensuel",
      annually: "Annuel",
      savings: "-17%",
      currency: "€",
      period_mo: "mois",
      packageLabel: "Formule",
      getStarted: "Commencer",
      mostPopular: "Le Plus Populaire",
      items: {
        monthly: [
          { name: "Challenger", price: 59, desc: "Commencez votre aventure avec les fondamentaux et un accès illimité aux cours.", features: ["Cours collectifs illimités", "Sessions débutant & intermédiaire", "Accès aux sacs", "Suivi de progression", "Conseils nutritionnels"] },
          { name: "Champion", price: 99, desc: "Entraînez-vous comme un champion avec un coaching dédié.", features: ["Tout Challenger inclus", "4 séances perso/mois", "Coaching technique avancé", "Bilans hebdomadaires", "Réservation prioritaire", "Analyse vidéo"], highlight: true },
          { name: "Élite", price: 149, desc: "L'expérience complète — coaching personnel illimité et préparation compétition.", features: ["Tout Champion inclus", "Coaching personnel illimité", "Préparation compétition", "Force & conditionnement", "Événements exclusifs", "Coach disponible 24h/7j"] },
        ],
        annually: [
          { name: "Challenger", price: 49, desc: "Commencez votre aventure avec les fondamentaux et un accès illimité aux cours.", features: ["Cours collectifs illimités", "Sessions débutant & intermédiaire", "Accès aux sacs", "Suivi de progression", "Conseils nutritionnels"] },
          { name: "Champion", price: 82, desc: "Entraînez-vous comme un champion avec un coaching dédié.", features: ["Tout Challenger inclus", "4 séances perso/mois", "Coaching technique avancé", "Bilans hebdomadaires", "Réservation prioritaire", "Analyse vidéo"], highlight: true },
          { name: "Élite", price: 124, desc: "L'expérience complète — coaching personnel illimité et préparation compétition.", features: ["Tout Champion inclus", "Coaching personnel illimité", "Préparation compétition", "Force & conditionnement", "Événements exclusifs", "Coach disponible 24h/7j"] },
        ],
      },
    },
    cta: {
      title: "Prêt pour",
      titleHighlight: "12 Rounds ?",
      desc: "Arrêtez les excuses. Commencez à progresser. Rejoignez-nous aujourd'hui.",
      btn1: "S'inscrire",
      btn2: "Réserver une Séance",
    },
    inscription: {
      badge: "Inscription Nouveau Membre",
      title: "Rejoignez le",
      highlight: "Gym",
      desc: "Remplissez le formulaire pour commencer votre aventure boxe.",
      name: "Nom Complet",
      phone: "Téléphone",
      email: "Email",
      emailOptional: "(facultatif)",
      goal: "Objectif Principal",
      goals: [
        { value: "weight_loss", label: "Perte de Poids", desc: "Brûler la graisse", icon: "🔥" },
        { value: "muscle_gain", label: "Force", desc: "Puissance & conditioning", icon: "💪" },
        { value: "endurance", label: "Endurance", desc: "Tenir la distance", icon: "🥊" },
        { value: "flexibility", label: "Technique", desc: "Habilité & mouvement", icon: "🎯" },
        { value: "general_fitness", label: "Forme Générale", desc: "Performance globale", icon: "⚡" },
      ],
      submit: "Soumettre l'Inscription",
      submitting: "En cours...",
      successTitle: "Bienvenue chez 12 Round",
      successDesc: "Votre inscription a été reçue. Notre équipe vous contactera bientôt pour finaliser votre adhésion.",
      backHome: "Retour à l'Accueil",
    },
    reservation: {
      badge: "Réserver une Séance",
      title: "Bloquez Votre",
      highlight: "Round",
      desc: "Coaching personnel ou cours collectif — réservez votre place.",
      name: "Nom",
      phone: "Téléphone",
      sessionType: "Type de Séance",
      types: [
        { value: "personal", label: "Entraînement Personnel", desc: "1-contre-1 avec votre coach", icon: "🎯" },
        { value: "group", label: "Cours Collectif", desc: "Entraînez-vous avec le groupe", icon: "🥊" },
      ],
      date: "Date",
      time: "Heure",
      pickDate: "Choisir une date",
      selectTime: "Choisir l'heure",
      submit: "Confirmer la Réservation",
      checking: "Vérification des disponibilités...",
      errorTitle: "Créneau Indisponible",
      successTitle: "Séance Confirmée",
      successDesc: "Votre créneau est réservé. Arrivez 10 minutes avant. Apportez vos gants.",
      backHome: "Retour à l'Accueil",
    },
    services_page: {
      badge: "Programmes d'Entraînement",
      title: "Choisissez Votre",
      highlight: "Protocole",
      desc: "Qu'il vous faille un coaching privé ou l'énergie des cours collectifs — nous avons le programme parfait.",
      services: [
        {
          title: "Boxe Personnelle", subtitle: "L'Expérience 1-contre-1",
          price: "85", period: "par séance",
          desc: "Coaching de boxe entièrement personnalisé adapté à votre niveau, vos objectifs et votre style. Le chemin le plus rapide vers une vraie progression.",
          features: ["Bilan technique complet", "Programme personnalisé", "Mitts, sac & sparring", "Conseils nutritionnels", "Accès direct au coach"],
        },
        {
          title: "Cours Collectifs", subtitle: "Progresser Ensemble",
          price: "99", period: "par mois",
          desc: "Cours de boxe collectifs à haute énergie qui développent la forme, la technique et l'esprit compétitif.",
          features: ["Cours illimités par mois", "Tous niveaux bienvenus", "Combinaisons pad & sac", "Tests fitness mensuels", "Soirées sparring communautaires"],
          popular: true,
        },
      ],
      book: "Réserver une Séance",
      join: "S'inscrire",
      openGymTitle: "Accès Salle Libre",
      openGymDesc: "Envie de travailler les sacs à votre rythme ? L'accès salle libre est disponible après une séance d'induction.",
      openGymCta: "Nous contacter pour les détails",
    },
    coach_page: {
      badge: "Coach Principal",
      role: "Coach de Boxe Principal",
      quote: "« La boxe est le sport le plus honnête au monde. On ne peut pas se cacher sur le ring. Chaque séance est un test de qui vous êtes vraiment — et de qui vous devenez. »",
      p1: "Ma philosophie de coaching repose sur trois piliers : technique, mental et conditionnement. Je n'enseigne pas seulement des coups — j'enseigne à penser, bouger et combattre comme un boxeur.",
      p2: "Que vous entriez dans une salle pour la première fois ou que vous prépariez votre prochain combat, mon approche est la même : disciplinée, structurée et acharnée.",
      p3: "Attendez des retours honnêtes. Des séances dures. Et de vrais résultats mesurables.",
      stats: [{ v: "12+", l: "Ans de Coach." }, { v: "50+", l: "Boxeurs Formés" }, { v: "3x", l: "Titre Régional" }],
      protocol: "La Méthode",
      credentials: "Certifications",
      certs: [
        "Coach Boxe AIBA Niveau 3",
        "Entraîneur Certifié GB Boxing",
        "Ex-Champion Amateur (72kg)",
        "Spécialiste Force & Conditionnement",
        "Certifié Premiers Secours & Médecine Sportive",
      ],
      expertise: [
        {
          title: "Boxe",
          desc: "Technique de boxe d'élite de la garde à la puissance knockout. Des fondamentaux du débutant au sparring de champion.",
          icon: "🥊"
        },
        {
          title: "Perte de Poids",
          desc: "Circuits de boxe à haute intensité conçus pour une combustion maximale des graisses tout en bâtissant un conditionnement athlétique.",
          icon: "🔥"
        },
        {
          title: "Construction Musculaire",
          desc: "Programmes de musculation renforcés par l'entraînement explosif à la boxe pour une masse musculaire fonctionnelle.",
          icon: "💪"
        },
        {
          title: "Récupération Addiction",
          desc: "Protocoles fitness pour la récupération d'addiction utilisant la discipline de la boxe pour reconstruire corps et esprit.",
          icon: "🛡️"
        }
      ],
      cta: "Réserver avec le Coach",
      readyTitle: "Prêt à Vous Entraîner ?",
      readyDesc: "Places de coaching personnel limitées. Réservez la vôtre avant qu'il soit trop tard.",
    },

    contact_page: {
      badge: "Prendre Contact",
      title: "Contactez",
      highlight: "Nous",
      desc: "Pas d'excuses. Prenez contact et assurez votre place dans le meilleur gym de boxe.",
      phone: "Téléphone", email: "Email", location: "Adresse", hours: "Horaires",
      phoneVal: "+44 20 0000 0000",
      emailVal: "info@12roundboxing.com",
      locationVal: "12 Champion Street, East London\nE1 4QP, Royaume-Uni",
      hoursVal: "Lun–Ven : 06h00 – 22h00\nSam–Dim : 08h00 – 18h00",
      mapTitle: "12 Round HQ",
      mapSub: "Gym de Boxe — East London",
      mapCta: "Ouvrir dans Google Maps",
      whatsapp: "Message WhatsApp",
    },
    payment_page: {
      title: "Paiement Sécurisé",
      subtitle: "Finalisez votre réservation",
      desc: "Vérifiez votre sélection et effectuez le paiement pour confirmer.",
      service: "Service",
      details: "Détails",
      total: "Total",
      currency: "€",
      payButton: "Payer Sécurisé",
      paying: "Traitement du paiement...",
      success: "Paiement Réussi !",
      backHome: "Retour à l'Accueil",
      gymInscription: "Inscription Gym",
      sessionBooking: "Réservation Séance",
    },
    footer: {
      desc: "L'académie de boxe d'élite de Londres. Coaching de haut niveau, résultats réels, mentalité de champion.",
      quickLinks: "Liens Rapides",
      joinUs: "Nous Rejoindre",
      membership: "Adhésion",
      bookSession: "Réserver",
      rights: "Tous droits réservés.",
      tagline: "Entraîne-toi comme un Champion",
    },
  },
};



type Translations = typeof translations.en;
interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
