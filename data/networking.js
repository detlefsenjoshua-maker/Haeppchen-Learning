const networkingData = {
  categories: [
    {
      id: "events",
      label: "Events",
      shortLabel: "Events"
    },
    {
      id: "continuous",
      label: "Indirektes & kontinuierliches Networking",
      shortLabel: "Kontinuierlich"
    },
    {
      id: "jobs",
      label: "Jobs & Karriere",
      shortLabel: "Jobs & Karriere"
    },
    {
      id: "finance",
      label: "Finanzierung & Gründung",
      shortLabel: "Finanzierung & Gründung"
    },
    {
      id: "foundations",
      label: "Stiftungen",
      shortLabel: "Stiftungen"
    },
    {
      id: "companies",
      label: "Unternehmen",
      shortLabel: "Unternehmen"
    },
    {
      id: "education",
      label: "Bildung, Universität & Forschung",
      shortLabel: "Bildung & Forschung"
    },
    {
      id: "associations",
      label: "Vereine & Verbände",
      shortLabel: "Vereine & Verbände"
    },
    {
      id: "other",
      label: "Weitere Möglichkeiten",
      shortLabel: "Weitere"
    }
  ],
  entries: [
    {
      id: "start-summit-2027",
      name: "START Summit",
      category: "events",
      location: "St. Gallen",
      date: "18.–19.03.2027",
      price: "119 CHF"
    },
    {
      id: "ai-mountain-summit-2027",
      name: "AI Mountain Summit",
      category: "events",
      description: "Summit zu künstlicher Intelligenz in Laax.",
      location: "Laax",
      date: "11.06.2027",
      price: "450 CHF"
    },
    {
      id: "digital-summit-2027",
      name: "Digital Summit 2027",
      category: "events",
      description: "Länderübergreifende Digitalisierungskonferenz in Vaduz.",
      location: "Vaduz",
      date: "16.03.2027",
      price: "150 CHF"
    },
    {
      id: "tech-summit-davos-2027",
      name: "Tech Summit",
      category: "events",
      location: "Davos",
      date: "02.–05.06.2027"
    },
    {
      id: "finance-forum-liechtenstein-2027",
      name: "Finance Forum Liechtenstein",
      category: "events",
      description: "Jährliche Finanzplatz-Konferenz in Vaduz.",
      location: "Vaduz",
      date: "19.05.2027",
      price: "120 CHF"
    },
    {
      id: "karrieretag-uni-liechtenstein-2027",
      name: "Karrieretag Uni Liechtenstein",
      category: "events",
      description: "Karriereanlass der Universität Liechtenstein.",
      location: "Vaduz",
      date: "05.11.2027",
      price: "Kostenlos"
    },
    {
      id: "welcome-days-summer-2027",
      name: "Welcome Days – Summer Semester 2027",
      category: "events",
      description: "Programm der Universität Liechtenstein mit Kick-off, Student Fair & Lounge, Welcome-Drink und International Dinner; einzelne Programmpunkte sind zielgruppenspezifisch obligatorisch.",
      location: "Universität Liechtenstein · Vaduz",
      date: "01.–05.02.2027",
      schedule: "Zentrale Welcome Days: 03.–04.02.2027",
      tags: ["Studierende", "Networking", "Campus"],
      website: "https://www.uni.li/"
    },
    {
      id: "unternehmertag-vaduz-2027",
      name: "Unternehmertag Vaduz 2027",
      category: "events",
      description: "Jährliche Wirtschaftsgrossveranstaltung in Vaduz.",
      location: "Vaduz",
      date: "30.06.2027",
      price: "120 CHF"
    },
    {
      id: "chasing-cancellara",
      name: "Chasing Cancellara",
      category: "events",
      description: "Radsport-Event; Termin, Ort und weitere Details sind noch offen."
    },
    {
      id: "netzwerk-ostschweiz",
      name: "Netzwerk Ostschweiz",
      category: "continuous",
      description: "Netzwerkanlässe in der Ostschweiz.",
      location: "Ostschweiz",
      schedule: "Diverse Anlässe",
      price: "70 CHF, abhängig vom Event"
    },
    {
      id: "start-vaduz",
      name: "START Vaduz",
      category: "continuous",
      description: "Studierenden-Community für Unternehmertum, Workshops und Kontakte zu Startups in Vaduz.",
      location: "Vaduz",
      schedule: "Diverse Anlässe",
      price: "Kostenlos",
      tags: ["Studierende", "Unternehmertum", "Startups"],
      website: "https://www.startvaduz.li/"
    },
    {
      id: "finance-after-work-lecture-vaduz",
      name: "Liechtenstein Finance After-Work Lecture Vaduz",
      category: "continuous",
      description: "After-Work-Vortragsreihe von Liechtenstein Finance.",
      location: "Vaduz",
      schedule: "Diverse Termine"
    },
    {
      id: "segel-surfing-club-liechtenstein",
      name: "Segel Surfing Club Liechtenstein",
      category: "continuous",
      description: "Segel- und Surfclub in Liechtenstein.",
      location: "Walensee",
      schedule: "Diverse Aktivitäten",
      price: "Divers"
    },
    {
      id: "yacht-club-fuerstentum-liechtenstein",
      name: "Yacht Club Fürstentum Liechtenstein",
      category: "continuous",
      description: "Yachtclub mit Revier am Walensee und Bodensee.",
      location: "Schaan · Walensee/Bodensee",
      schedule: "Diverse Aktivitäten",
      price: "Effektiv kostenlos"
    },
    {
      id: "lpcs-finance-club",
      name: "LPCS Finance Club",
      category: "continuous",
      description: "Studierendenorganisation der Universität Liechtenstein mit Unternehmenskontakten.",
      location: "Vaduz",
      schedule: "Workshops, Case Competitions und Vereinsanlässe",
      price: "Kostenlos nach Bewerbung und Interview",
      tags: ["Studierende", "Finance", "Workshops"]
    },
    {
      id: "gis-podcast",
      name: "GIS Podcast",
      category: "continuous",
      description: "Podcast von Geopolitical Intelligence Services zu geopolitischen Themen."
    },
    {
      id: "maun-ten-community-run",
      name: "[MAUN.TEN] Community Run",
      category: "continuous",
      description: "Wöchentlicher Community-Lauf für jedes Leistungsniveau in St. Moritz.",
      location: "Leichtathletikbahn St. Moritz · gegenüber Via Mezdi 12",
      schedule: "Jeden Donnerstag · 18 Uhr",
      price: "Kostenfrei",
      tags: ["Laufen", "Community", "Sport"],
      website: "https://maun-ten.com/"
    },
    {
      id: "swiss-kitesurf-silvaplana-2027",
      name: "Saison Member Kitebeach Silvaplana 2027",
      category: "continuous",
      description: "Memberclub für selbstständige Kitesurferinnen und Kitesurfer an der Kitebeach Silvaplana; Voraussetzung sind eine in der Schweiz gültige Haftpflichtversicherung und ausreichendes Fahrlevel.",
      location: "Kitebeach Silvaplana",
      schedule: "Saison 2027",
      price: "CHF 100.– / Saison",
      tags: ["Kitesurf", "Memberclub", "Sport"],
      website: "https://shop.kitesailing.ch/en/startseite/swisskitesurf/saison-member-kitebeach-silvaplana"
    },
    {
      id: "alpe-suecka",
      name: "Alpe Sücka",
      category: "continuous",
      description: "Alp und Berggasthaus im Saminatal mit Übernachtungsmöglichkeiten.",
      location: "Saminatal · Triesenberg",
      schedule: "Ende Mai bis Anfang September",
      tags: ["Berggasthaus", "Alpe", "Regional"],
      website: "https://agt.li/index.php/unsere-alpen/alpe-suecka"
    },
    {
      id: "netzwerk-liechtenstein-li",
      name: "netzwerk-liechtenstein.li",
      category: "continuous",
      description: "Plattform für Unternehmensnetzwerke mit Firmenliste, Veranstaltungen, Kleinanzeigen und KMU-Informationen.",
      location: "Liechtenstein",
      tags: ["Firmenliste", "Veranstaltungen", "KMU"],
      website: "https://www.netzwerk-liechtenstein.li/"
    },
    {
      id: "crowd-li",
      name: "crowd.li",
      category: "continuous",
      description: "Digitale Innovationsplattform, die Wissen, Menschen und Technologie in Liechtenstein verbindet.",
      location: "Liechtenstein",
      tags: ["Innovation", "Plattform", "Technologie"],
      website: "https://crowd.li/"
    },
    {
      id: "expert-hub-li",
      name: "expert-hub.li",
      category: "continuous",
      description: "Zentrale Plattform für digitale Beratung und Expertenwissen aus Liechtenstein.",
      location: "Liechtenstein",
      tags: ["Beratung", "Expertenwissen", "Online"],
      website: "https://expert-hub.li/"
    },
    {
      id: "coworkingspace-li",
      name: "Coworking Space Vaduz",
      category: "continuous",
      description: "Gemeinschaftsbüro mit Arbeitsplätzen, Community, Eventlocation und kostenloser Erstberatung zur Firmengründung.",
      location: "Vaduz",
      price: "Flexible Mitgliedschaft CHF 240/Jahr",
      tags: ["Coworking", "Community", "Firmengründung", "Eventlocation"],
      website: "https://www.coworkingspace.li/"
    },
    {
      id: "fc-vaduz-tickets",
      name: "FC Vaduz – Einzel- und Saisonkarten",
      category: "continuous",
      description: "Heimspiele des FC Vaduz als wiederkehrender Begegnungsort; Einzeltickets und Saisonkarten sind online erhältlich, Saisonkarten sind übertragbar und digital erhältlich.",
      location: "Rheinpark Stadion · Vaduz",
      schedule: "Heimspiele · Saison 2026/27",
      price: "Saisonkarten 2026/27: Erwachsene CHF 290.––500.–, ermässigt CHF 220.––360.–; Rückrunde zum halben Preis",
      tags: ["Fussball", "Saisonkarte", "Community", "Sport"],
      website: "https://www.fcvaduz.li/tickets"
    },
    {
      id: "dompfarrei-st-florin",
      name: "Dompfarrei St. Florin",
      category: "continuous",
      description: "Katholische Dompfarrei mit regelmässigen Gottesdiensten in der Kathedrale St. Florin; Fest- und Chorgottesdienste werden teilweise im Livestream übertragen.",
      location: "Kathedrale St. Florin · Vaduz",
      schedule: "Wöchentliche Gottesdienste · aktuelle Zeiten auf der Website",
      tags: ["Gottesdienste", "Community", "Livestream"],
      website: "https://www.dompfarrei.li/"
    },
    {
      id: "liechtensteinjobs-li",
      name: "liechtensteinjobs.li",
      category: "jobs",
      description: "Stellenportal für Liechtenstein und die benachbarte Südostschweiz mit Jobabo und Merkliste.",
      location: "Liechtenstein · Südostschweiz",
      schedule: "Täglich neue Stellenangebote",
      tags: ["Stellenportal", "Jobabo"],
      website: "https://www.liechtensteinjobs.li/"
    },
    {
      id: "ostjob-ch",
      name: "ostjob.ch",
      category: "jobs",
      description: "Stellenportal für die Ostschweiz mit Jobabo und Merkliste.",
      location: "Ostschweiz",
      schedule: "Täglich neue Stellenangebote",
      price: "Jobabo kostenlos",
      tags: ["Stellenportal", "Jobabo"],
      website: "https://www.ostjob.ch/"
    },
    {
      id: "100000jobs-ch-liechtenstein",
      name: "100000jobs.ch – Liechtenstein",
      category: "jobs",
      description: "Regionale Jobübersicht für Liechtenstein mit Stellenangeboten und Ratgeberinhalten.",
      location: "Liechtenstein",
      tags: ["Stellenportal", "Ratgeber"],
      website: "https://www.100000jobs.ch/region-liechtenstein"
    },
    {
      id: "aha-job-alert",
      name: "aha Job-Alert",
      category: "jobs",
      description: "Job-Alert und Jobbörse für Ferienjobs, Nebenjobs und Praktika in Liechtenstein und der Region.",
      location: "Liechtenstein · Region",
      tags: ["Stellenportal", "Jobbörse", "Jugendliche", "Ferienjobs", "Nebenjobs", "Praktika"],
      website: "https://www.aha.li/job-alert"
    },
    {
      id: "joblie-li",
      name: "joblie.li",
      category: "jobs",
      description: "Stellenangebote aus Liechtenstein mit Filtern nach Branche, Ort, Pensum und Arbeitsmodell.",
      location: "Liechtenstein",
      schedule: "Täglich neue Jobs aus der Pendler-Region",
      tags: ["Stellenportal", "Liechtenstein", "Filter"],
      website: "https://joblie.li/stellenangebote"
    },
    {
      id: "gassner-personalberatung",
      name: "Gassner Personalberatung Est.",
      category: "jobs",
      description: "Neutrale Personalberatung und Personalvermittlung in Liechtenstein und der Schweiz, unter anderem für Gastronomie, Catering und Schlüsselpositionen.",
      location: "Triesen",
      tags: ["Personalberatung", "Personalvermittlung", "Recruiting"],
      website: "https://www.gassnerpersonal.li/"
    },
    {
      id: "atu-initiativbewerbung",
      name: "ATU – Initiativbewerbung",
      category: "jobs",
      description: "Initiativbewerbung beim international tätigen Treuhandunternehmen ATU für Interessierte, die keine passende ausgeschriebene Vakanz gefunden haben.",
      location: "Vaduz",
      schedule: "Pensum nach Vereinbarung · Eintritt per sofort oder nach Vereinbarung",
      tags: ["Initiativbewerbung", "Treuhand", "Karriere"],
      website: "https://atu.li/karriere/initiativbewerbung"
    },
    {
      id: "bg-ost-sued-kmu",
      name: "BG OST-SÜD Bürgschaftsgenossenschaft für KMU",
      category: "finance",
      description: "Von Bund anerkannte Bürgschaftsgenossenschaft, die KMU mit Bürgschaften bis CHF 1 Million bei Bankkrediten unterstützt.",
      location: "Ostschweiz",
      tags: ["KMU", "Bürgschaften", "Finanzierung"],
      website: "https://www.bgost.ch/ueber-uns"
    },
    {
      id: "seca-unternehmensfinanzierung",
      name: "SECA – Schweizerische Vereinigung für Unternehmensfinanzierung",
      category: "finance",
      description: "Interessenvertretung für Private Equity, Venture Capital und Corporate Finance in der Schweiz.",
      location: "Schweiz",
      tags: ["Private Equity", "Venture Capital", "Corporate Finance"],
      website: "https://www.seca.ch/"
    },
    {
      id: "startzentrum-ahead-zuerich",
      name: "Startzentrum Zürich / Ahead Zürich",
      category: "finance",
      description: "Kompetenzzentrum für Gründende und Jungunternehmen im Kanton Zürich; die Angebote sind in Ahead Zürich gebündelt.",
      location: "Zürich",
      tags: ["Gründung", "Jungunternehmen", "Innovation"],
      website: "https://ahead-zh.ch/"
    },
    {
      id: "crowd-li-crowdfunding",
      name: "crowd.li Crowdfunding",
      category: "finance",
      description: "Finanzierung zukunftsweisender Ideen, Pilotprojekte, Startups und wirkungsorientierter Unternehmen über Crowdfunding.",
      location: "Liechtenstein",
      tags: ["Crowdfunding", "Startups", "Pilotprojekte"],
      website: "https://crowd.li/crowdfunding/"
    },
    {
      id: "fuerst-franz-josef-stiftung",
      name: "Fürst Franz Josef von Liechtenstein Stiftung",
      category: "foundations",
      description: "Gemeinnützige Stiftung des fürstlichen Hauses Liechtenstein."
    },
    {
      id: "haus-gutenberg-stiftung",
      name: "Haus Gutenberg Stiftung",
      category: "foundations",
      description: "Stiftung aus der Ausgangsliste; weitere Informationen folgen."
    },
    {
      id: "hilti-foundation",
      name: "HILTI Foundation",
      category: "foundations",
      description: "Stiftung aus der Ausgangsliste; weitere Informationen folgen."
    },
    {
      id: "gis-geopolitical-intelligence-services",
      name: "GIS – Geopolitical Intelligence Services AG",
      category: "companies",
      description: "Geopolitischer Think Tank und Beratungsdienst mit Sitz in Vaduz.",
      location: "Vaduz",
      tags: ["Geopolitik", "Think Tank"]
    },
    {
      id: "areva",
      name: "AREVA Allgemeine Revisions- und Treuhand AG",
      category: "companies",
      description: "Wirtschaftsprüfungs- und Treuhandgesellschaft.",
      location: "Vaduz · Buchs SG",
      tags: ["Wirtschaftsprüfung", "Treuhand"]
    },
    {
      id: "aac-revision",
      name: "AAC Revision AG",
      category: "companies",
      description: "Wirtschaftsprüfungs- und Treuhandgruppe.",
      location: "Triesen",
      tags: ["Wirtschaftsprüfung", "Treuhand"]
    },
    {
      id: "audita",
      name: "Audita Revisions-AG",
      category: "companies",
      description: "Unabhängige Wirtschaftsprüfungs- und Beratungsgesellschaft.",
      location: "Vaduz",
      tags: ["Wirtschaftsprüfung", "Beratung"]
    },
    {
      id: "bdo-liechtenstein",
      name: "BDO Liechtenstein",
      category: "companies",
      description: "Liechtensteiner Mitglied des internationalen BDO-Netzwerks mit Schwerpunkt Wirtschaftsprüfung.",
      location: "Vaduz",
      tags: ["Wirtschaftsprüfung"]
    },
    {
      id: "pwc-liechtenstein",
      name: "PwC Liechtenstein",
      category: "companies",
      description: "Wirtschaftsprüfungs- und Assurance-Angebote, unter anderem für Asset Management.",
      location: "Vaduz",
      tags: ["Wirtschaftsprüfung", "Asset Management"]
    },
    {
      id: "andrass",
      name: "ANDRASS Wirtschaftsprüfung GmbH",
      category: "companies",
      description: "Wirtschaftsprüfungsgesellschaft in Triesen.",
      location: "Triesen",
      tags: ["Wirtschaftsprüfung"]
    },
    {
      id: "lirex",
      name: "LIREX AG",
      category: "companies",
      description: "Treuhand- und Wirtschaftsprüfungsgesellschaft.",
      location: "Vaduz · St. Gallen",
      tags: ["Wirtschaftsprüfung", "Treuhand"]
    },
    {
      id: "congenia",
      name: "Congenia Audit Anstalt",
      category: "companies",
      description: "Wirtschaftsprüfungsgesellschaft in Eschen.",
      location: "Eschen",
      tags: ["Wirtschaftsprüfung"]
    },
    {
      id: "schuessler-consulting",
      name: "Schüßler-Consulting",
      category: "companies",
      description: "Unabhängige Executive Advisory aus Liechtenstein für Strategie, Finanzierung, Transaktionen und operative Umsetzung.",
      location: "Liechtenstein",
      tags: ["Strategie", "Finanzierung", "Transaktionen"],
      website: "https://schuessler-consulting.com/"
    },
    {
      id: "lcx-ag",
      name: "LCX AG",
      category: "companies",
      description: "Liechtensteinisches Blockchain- und Digital-Asset-Unternehmen; lcx.li nimmt laut offiziellem Hinweis keine neuen Registrierungen an.",
      location: "Vaduz",
      tags: ["Blockchain", "Digital Assets", "Krypto"],
      website: "https://lcx.li/"
    },
    {
      id: "ppmc-analytics-ag",
      name: "ppmc analytics ag",
      category: "companies",
      description: "Beratung, Entwicklung, Implementierung, Schulung und Betreuung von Business-Intelligence-Lösungen.",
      location: "Ruggell",
      tags: ["Business Intelligence", "Data Analytics"],
      website: "https://www.ppmcag.com/business-intelligence"
    },
    {
      id: "altmann-consultants",
      name: "Altmann Consultants GmbH",
      category: "companies",
      description: "Compliance-Beratung und Weiterbildung mit In-House-Trainings, Online-Kursen und E-Learning.",
      location: "Liechtenstein · Schweiz",
      tags: ["Compliance", "E-Learning", "Weiterbildung"],
      website: "https://www.altmann-consultants.com/"
    },
    {
      id: "begamo",
      name: "BeGaMo®",
      category: "companies",
      description: "Plattform für Energie, regulatorische Verpflichtungen, Nachhaltigkeit und Innovation auf gemeinsamer Datengrundlage – für Industrieunternehmen.",
      tags: ["Nachhaltigkeit", "Reporting", "Innovation", "Industrie"],
      website: "https://begamo.com/en/"
    },
    {
      id: "floin-ag",
      name: "Floin AG",
      category: "companies",
      description: "Registrierter Anbieter virtueller Vermögensdienstleistungen (VASP) mit Krypto-Plattform und Fokus auf Sicherheit und Compliance.",
      location: "Vaduz",
      tags: ["Krypto", "VASP", "Compliance"],
      website: "https://floin.com/de/"
    },
    {
      id: "graber-advisory",
      name: "Graber Advisory Anstalt",
      category: "companies",
      description: "Compliance- und Rechtsdienstleistungen zu Regulatory Compliance, Financial Crime, Sanktionen, Cyber Security und Datenschutz.",
      location: "Vaduz",
      tags: ["Compliance", "Datenschutz", "Cyber Security"],
      website: "https://www.gaa.li/"
    },
    {
      id: "gst-network-ag",
      name: "GST Network AG",
      category: "companies",
      description: "Expertennetzwerk für Projektmanagement, Koordination, Firmengründungen, Unternehmensstrukturen und Investment- sowie Start-up-Vorhaben.",
      location: "Vaduz · international",
      tags: ["Projektmanagement", "Firmengründung", "Netzwerk"],
      website: "https://www.gst-network.com/"
    },
    {
      id: "appleby",
      name: "Appleby",
      category: "companies",
      description: "Internationale Offshore-Kanzlei mit elf Standorten; im offiziellen Standortverzeichnis ist kein Büro in Liechtenstein aufgeführt.",
      location: "International",
      tags: ["Offshore-Recht", "Rechtsberatung", "International"],
      website: "https://www.applebyglobal.com/locations/"
    },
    {
      id: "accuro-fund-solutions",
      name: "Accuro Fund Solutions AG",
      category: "companies",
      description: "One-Stop-Shop für Fondslösungen mit Fokus auf Liechtenstein und weitere Domizile; Fondsadministration, Reporting, Middle Office, Riskmanagement und Fondsgründungen.",
      location: "Vaduz",
      tags: ["Fonds", "Fund Administration", "Fondsgründung"],
      website: "https://www.accuro-funds.li/"
    },
    {
      id: "atu-allgemeines-treuunternehmen",
      name: "Allgemeines Treuunternehmen (ATU)",
      category: "companies",
      description: "International tätiges Treuhand- und Beratungsunternehmen für Vermögensstrukturierung, Steuerberatung, Family Office und Nachfolgeplanung.",
      location: "Liechtenstein · international",
      tags: ["Treuhand", "Vermögensstrukturierung", "Family Office"],
      website: "https://atu.li/"
    },
    {
      id: "marxer-attorneys",
      name: "Marxer Attorneys",
      category: "companies",
      description: "Rechtsanwaltskanzlei in Vaduz mit Fachbereichen unter anderem Bank- und Kapitalmarktrecht, Gesellschaftsrecht/M&A, Steuerrecht, Compliance und Private Clients.",
      location: "Vaduz",
      tags: ["Rechtsberatung", "M&A", "Compliance"],
      website: "https://www.marxer.law/"
    },
    {
      id: "industrie-finanzkontor",
      name: "Industrie- und Finanzkontor Etablissement",
      category: "companies",
      description: "International ausgerichtetes Treuhandunternehmen mit Expertise in grenzüberschreitender Vermögensstrukturierung und generationenübergreifender Vermögenserhaltung.",
      location: "Liechtenstein",
      tags: ["Treuhand", "Vermögensstrukturierung", "Nachfolge"],
      website: "https://www.iuf.li/de/"
    },
    {
      id: "schreiber-zindel-treuhand",
      name: "Schreiber & Zindel Treuhand-Anstalt",
      category: "companies",
      description: "Errichtung und Verwaltung von Rechtsträgern, Vermögensstrukturierung, Buchhaltung, Steuern, Fintech und Nachfolgeplanung.",
      location: "Vaduz",
      tags: ["Treuhand", "Fintech", "Nachfolgeplanung"],
      website: "https://www.szta.li/"
    },
    {
      id: "audina-treuhand",
      name: "Audina Treuhand AG",
      category: "companies",
      description: "Family Office, Treuhand, Vermögensschutz, internationale Steuerplanung und Nachfolgeplanung mit Standort in Vaduz.",
      location: "Vaduz",
      tags: ["Family Office", "Treuhand", "Vermögensschutz"],
      website: "https://www.audina.com/en/services/family-office"
    },
    {
      id: "ernst-nigg-treuhand",
      name: "Ernst Nigg Treuhand- und Verwaltungsanstalt",
      category: "companies",
      description: "Konzeption und Betreuung privater und unternehmerischer Strukturen, Ansiedelung, Verwaltung und Steuerberatung in Liechtenstein.",
      location: "Vaduz",
      tags: ["Treuhand", "Verwaltung", "Steuerberatung"],
      website: "https://www.etrust.cc/de/"
    },
    {
      id: "fidinam",
      name: "Fidinam",
      category: "companies",
      description: "Steuer-, Wirtschafts-, Immobilien- und Digitalberatung für Privatpersonen, Unternehmen und institutionelle Kunden in der Schweiz.",
      location: "Schweiz",
      tags: ["Steuerberatung", "Unternehmensberatung", "Digitalberatung"],
      website: "https://www.fidinam.com/de/"
    },
    {
      id: "neufeldhof-hoflada",
      name: "Neufeldhof Hoflada",
      category: "companies",
      description: "Hofladen mit regionalen Produkten, Eiern, Fleisch, Geschenkkörben und Vadozner Microgreens.",
      location: "Vaduz",
      schedule: "Täglich 08.00–19.00 Uhr",
      tags: ["Hofladen", "Regionale Produkte", "Geschenkkörbe", "Microgreens"],
      website: "https://www.neufeldhof.li/hoflada"
    },
    {
      id: "first-advisory",
      name: "First Advisory",
      category: "companies",
      description: "Inhabergeführtes Finanzdienstleistungsunternehmen seit 1954 mit Beratung zu Vermögensstrukturierung, Vermögensverwaltung, Nachfolgeplanung und Governance.",
      location: "Vaduz",
      tags: ["Vermögensberatung", "Nachfolgeplanung", "Governance"],
      website: "https://first.li/"
    },
    {
      id: "griffin-group",
      name: "Griffin Group",
      category: "companies",
      description: "International ausgerichtetes Multi-Family-Office sowie Anbieter von Treuhand- und Corporate Services; Gründung und Verwaltung von Stiftungen und Trusts, Vermögensstrukturierung und Family-Office-Services.",
      location: "Schaan · international",
      tags: ["Family Office", "Treuhand", "Stiftungen", "Trusts"],
      website: "https://griffin.li/"
    },
    {
      id: "gtr-trust",
      name: "GTR Trust reg.",
      category: "companies",
      description: "FMA-lizenziertes Treuhandunternehmen in Vaduz mit mehr als 30 Jahren Erfahrung; Treuhand, Verwaltung, Vermögensverwaltung, Family Office und gemeinnützige Strukturen.",
      location: "Vaduz",
      tags: ["Treuhand", "Verwaltung", "Family Office", "Gemeinnützigkeit"],
      website: "https://gtr-trust.com/"
    },
    {
      id: "lcg-treuhand",
      name: "LCG Treuhand AG",
      category: "companies",
      description: "Konzessioniertes Treuhand- und Steuerberatungsunternehmen in Vaduz; Gründung und Verwaltung von Kapitalgesellschaften, Stiftungen und Trusts sowie Vermögens- und Nachfolgeplanung.",
      location: "Vaduz",
      tags: ["Treuhand", "Steuerberatung", "Stiftungen", "Trusts"],
      website: "https://www.treuhand-liechtenstein.li/"
    },
    {
      id: "continor-treuhand",
      name: "Continor Treuhand Anstalt",
      category: "companies",
      description: "Konzessioniertes liechtensteinisches Treuhandunternehmen für die Gründung und Verwaltung von Rechtsträgern, Stiftungen und Trusts; Nachlassplanung, Vermögenssicherung und gemeinnützige Ziele.",
      location: "Liechtenstein",
      tags: ["Treuhand", "Stiftungen", "Trusts", "Nachlassplanung"],
      website: "https://www.continor.li/"
    },
    {
      id: "fsp-ag",
      name: "FS+P AG – Felder Sprenger + Partner",
      category: "companies",
      description: "Voll lizenziertes Treuhand- und Beratungsunternehmen in Schaan mit Steuerberatung, Vermögenssicherung, Stiftungen und internationaler Beratung.",
      location: "Schaan",
      tags: ["Treuhand", "Steuerberatung", "Stiftungen", "Vermögenssicherung"],
      website: "https://www.fsp.li/"
    },
    {
      id: "universitaet-liechtenstein",
      name: "Universität Liechtenstein",
      category: "education",
      description: "Universität mit Studien-, Forschungs- und Karriereangeboten.",
      location: "Vaduz"
    },
    {
      id: "liechtenstein-institut",
      name: "Liechtenstein Institut",
      category: "education",
      description: "Forschungsinstitut zu Recht, Politik, Wirtschaft und Geschichte.",
      location: "Bendern",
      schedule: "Diverse Veranstaltungen",
      price: "Diverse Angebote kostenlos"
    },
    {
      id: "career-service-uni-liechtenstein",
      name: "Career Service Uni Liechtenstein",
      category: "education",
      description: "Career-Service-Angebot der Universität Liechtenstein.",
      location: "Vaduz",
      schedule: "Diverse Angebote",
      price: "Divers"
    },
    {
      id: "univision-studentische-ub",
      name: "UniVision studentische UB",
      category: "education",
      description: "Studentisches Angebot in Vaduz.",
      location: "Vaduz",
      schedule: "Diverse Angebote",
      price: "Kostenlos"
    },
    {
      id: "liechtenstein-finance",
      name: "Liechtenstein Finance",
      category: "associations",
      description: "Dachorganisation des liechtensteinischen Finanzplatzes."
    },
    {
      id: "wirtschaftspruefer-vereinigung",
      name: "Liechtensteinische Wirtschaftsprüfer-Vereinigung (WPV)",
      category: "associations",
      description: "Berufsverband der Wirtschaftsprüfer in Liechtenstein.",
      website: "https://wpv.li"
    },
    {
      id: "treuhandkammer",
      name: "Liechtensteinische Treuhandkammer",
      category: "associations",
      description: "Berufsorganisation im Treuhandwesen mit Ausbildungsangeboten.",
      website: "https://thk.li"
    },
    {
      id: "step-knowledge-hub",
      name: "STEP – Society of Trust and Estate Practitioners",
      category: "associations",
      description: "Internationale Fachvereinigung für Trust- und Nachlassplanung mit Knowledge Hub, Fachinhalten, Events und Membership.",
      location: "International",
      tags: ["Trusts", "Estate Planning", "Fachnetzwerk"],
      website: "https://www.step.org/knowledge-hub/knowledge"
    },
    {
      id: "vlgst",
      name: "Vereinigung liechtensteinischer gemeinnütziger Stiftungen und Trusts (VLGST)",
      category: "associations",
      description: "Plattform für Dialog und Erfahrungsaustausch zwischen gemeinnützigen Stiftungen und Trusts; Interessenvertretung, gute Förderpraxis und Weiterentwicklung des Philanthropie-Standorts Liechtenstein.",
      location: "Liechtenstein",
      tags: ["Philanthropie", "Stiftungen", "Trusts", "Erfahrungsaustausch"],
      website: "https://www.vlgst.li/"
    },
    {
      id: "philea",
      name: "Philea – Philanthropy Europe Association",
      category: "associations",
      description: "Europäischer Philanthropieverband mit Mitgliedern in über 30 Ländern; vernetzt Stiftungen und Infrastrukturorganisationen und verstärkt die gemeinsame Stimme der Philanthropie.",
      location: "Brüssel · Europa",
      tags: ["Philanthropie", "Stiftungen", "Netzwerk", "Europa"],
      website: "https://philea.eu/about/about-philea/"
    },
    {
      id: "podcast-ki-schweizer-wirtschaftspruefung",
      name: "Podcast: KI in der Schweizer Wirtschaftsprüfung",
      category: "other",
      description: "Eigene Podcast-Idee als Netzwerkformat; das Konzept ist noch in Vorbereitung.",
      tags: ["Podcast", "KI", "Wirtschaftsprüfung"]
    },
    {
      id: "strategic-networking-matchmaking",
      name: "Strategic Networking & Matchmaking",
      category: "other",
      description: "Praxisnotizen zu klarer Selbstvorstellung, verlässlicher Kommunikation, frühzeitigem Erscheinen und dem Verbinden passender Kontakte.",
      tags: ["Selbstvorstellung", "Matchmaking", "Kommunikation"]
    },
    {
      id: "fast-company",
      name: "Fast Company",
      category: "other",
      description: "Wirtschaftsmedium mit Fokus auf Innovation, Technologie, Leadership, Design und Zukunft der Arbeit.",
      tags: ["Medien", "Innovation", "Technologie"],
      website: "https://www.fastcompany.com/"
    },
    {
      id: "nzz",
      name: "NZZ – Neue Zürcher Zeitung",
      category: "other",
      description: "Schweizer Nachrichtenmedium mit Hintergründen und Meinungen zu Politik, Wirtschaft, Digital und internationalen Themen.",
      tags: ["Medien", "Nachrichten", "Wirtschaft"],
      website: "https://www.nzz.ch/"
    },
    {
      id: "brand-eins",
      name: "brand eins",
      category: "other",
      description: "Wirtschaftsmagazin und Denkplattform über Menschen und Unternehmen, die neue Wege in Wirtschaft und Arbeitswelt gehen.",
      tags: ["Medien", "Wirtschaft", "Veränderung"],
      website: "https://www.brandeins.de/"
    },
    {
      id: "swiss-graph",
      name: "Swiss Graph",
      category: "other",
      description: "KI-Konnektor für Handelsregister-Recherche zu Unternehmen und Personen sowie CRM- und Rechnungsworkflows; Änderungen werden zur Bestätigung vorgelegt.",
      location: "Zug · Schweiz",
      tags: ["Handelsregister", "KI", "CRM", "Recherche"],
      website: "https://graph.swiss/"
    },
    {
      id: "stifta",
      name: "Stiftungs- und Trustaufsichtsbehörde (STIFTA)",
      category: "other",
      description: "Aufsichtsbehörde des Amtes für Justiz für gemeinnützige Stiftungen und Trusts sowie bestimmte gemeinnützige Anstalten; hervorgegangen aus der Stiftungsaufsichtsbehörde (STIFA).",
      location: "Vaduz",
      tags: ["Behöre", "Stiftungen", "Trusts", "Aufsicht"],
      website: "https://www.stifa.li/de/"
    },
    {
      id: "vaterland-homepage-mehr",
      name: "Vaterland – Homepage & mehr Monatsabo",
      category: "other",
      description: "Digitalabo mit unbegrenztem Zugriff auf vaterland.li und die App, E-Papern von Liewo, KuL und Vaterland Magazine sowie dem Vaterland-WhatsApp-Kanal.",
      location: "Liechtenstein · digital",
      schedule: "Monatsabo",
      price: "CHF 12.90 / Monat",
      tags: ["Medien", "Digitalabo", "Nachrichten", "WhatsApp"],
      website: "https://www.vaterland.li/abo-services/formulare/weitere-abos-preisvorteile-art-420436"
    }
  ]
};

globalThis.NETWORKING_DATA = networkingData;

if (typeof module !== "undefined" && module.exports) {
  module.exports = networkingData;
}
