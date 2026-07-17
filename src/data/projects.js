export const projects = [
  {
    id: "solyield",
    title: "SolYield",
    subtitle: "Solar Field Companion",
    badge: "Completed · Round 2 Hackathon",
    badgeTone: "copper",

    description:
      "Contributed to building a mobile application for solar field technicians, focused on improving field operations through digital reporting and scheduling.",

    features: [
      "Visit scheduling",
      "Report generation",
      "Calendar integration",
      "Offline-first workflow",
      "Technician productivity tools",
    ],

    workedWith: [
      "React Native",
      "Expo",
      "WatermelonDB",
    ],

    workedWithNote:
      "Worked with these technologies during the project.",

    github:
      "https://github.com/milanar292/solyield_app",

    lessons: [
      "Learned how offline-first data flows are structured when connectivity can't be assumed in the field.",
      "Saw first-hand how scheduling and reporting features need to be built around a technician's actual workflow, not just the data model.",
    ],

    challenges: [
      "Coordinating shared state across an offline-first app as a contributor new to React Native.",
      "Translating field-technician feedback into concrete UI changes on a tight hackathon timeline.",
    ],

    futureImprovements: [
      "Add proper conflict resolution for offline data syncing.",
      "Expand reporting into exportable formats for supervisors.",
    ],

    screenshots: [
      "/certificates/Solyield.png",
    ],
  },

  {
    id: "womens-safety",
    title: "Women's Safety Application",
    subtitle: "Emergency support, hackathon build",

    badge: "Hackathon Prototype",
    badgeTone: "teal",

    description:
      "Developed as part of Kerala's largest women's hackathon, aimed at improving women's safety through technology-enabled emergency support.",

    problem:
      "Women often need a fast, low-friction way to alert trusted contacts or nearby help during unsafe situations, without fumbling through a complex app.",

    solution:
      "A prototype focused on one-tap emergency alerts and location sharing, designed to be usable under stress.",

    currentProgress:
      "Core alert flow and prototype interactions were built and demoed within the hackathon timeframe.",

    futureScope:
      "Real-time location tracking, integration with local emergency services, and a more resilient offline fallback.",

    certificate: "/certificates/tinkherhack.pdf",

    screenshots: [
      "/projects/women-safety-1.png",
      "/projects/women-safety-2.png",
    ],

    github: null,
  },


  {
    id: "internship-finder",
    title: "Internship Finder",
    subtitle: "Student-focused discovery tool",

    badge: "Work In Progress",
    badgeTone: "muted",

    description:
      "A student-focused application aimed at simplifying internship discovery, currently under active development.",

    currentFeatures: [
      "Basic listing and search structure",
      "Early UI for browsing opportunities",
    ],

    futureRoadmap: [
      "Filtering by domain, location, and duration",
      "Saved listings and application tracking",
      "Notifications for new postings matching a student's interests",
    ],

    problemsSolved: [
      "Internship listings are scattered across many sources, making discovery slow for students.",
      "Aims to bring relevant listings into one simple, student-friendly place.",
    ],

    github: "https://github.com/milanar292/internship-finder",,
  },
];