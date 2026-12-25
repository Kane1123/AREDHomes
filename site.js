/* ARED website: everything you will want to change is in this file.

   RULE: never write a block, pocket, plot number or street address here.
   Sector only. Share the exact location in person or on WhatsApp.
   The one exception is the office address below.                             */

window.ARED = {
  whatsapp: "",      // enquiry number with country code, digits only, e.g. "919800000000"
  phone: "",         // for the Call link, e.g. "+919800000000"
  instagram: "",     // your handle without @
  visitTimes: [      // English, Hindi
    ["Morning", "सुबह"], ["Afternoon", "दोपहर"], ["Evening", "शाम"]
  ],

  /* OFFICE: shown on About us and in the footer. Update the ratings now and then. */
  office: {
    listed: "Ashok Properties",
    address: "Bhagwan Mahavir Marg, Pocket\u00a015, Sector\u00a024, Rohini, Delhi\u00a0110085",
    addressHi: "भगवान महावीर मार्ग, पॉकेट 15, सेक्टर 24, रोहिणी, दिल्ली 110085",
    hours: "Open every day, 9 am to 8 pm",  hoursHi: "हर दिन खुला, सुबह 9 से रात 8 बजे",
    map: "https://www.google.com/maps/search/?api=1&query=Ashok%20Properties%2C%20Sector%2024%2C%20Rohini%2C%20Delhi&query_place_id=ChIJXx_zBsgGDTkR-V2VN2xwv0s",
    asOf: "December 2026",  asOfHi: "दिसंबर 2026",
    ratings: [   // site, rating, number of reviews, link
      ["Google", "4.6", 29, "https://www.google.com/maps/search/?api=1&query=Ashok%20Properties%2C%20Sector%2024%2C%20Rohini%2C%20Delhi&query_place_id=ChIJXx_zBsgGDTkR-V2VN2xwv0s"],
      ["Justdial", "4.6", 36, "https://www.justdial.com/Delhi/Ashok-Properties-Near-Soverign-Public-School-Rohini-Sector-24/011PXX11-XX11-121019151202-T3L4_BZDET"]
    ]
  },

  /* ABOUT US: people to show on the About us page. The section stays hidden while this is empty.
     Example: { name: "Full name", nameHi: "", role: "Founder", roleHi: "", photo: "img/name.jpg" }  */
  people: [],

  /* PROJECTS
     To add one, copy a block from { to }, and change it. Cards appear in this order.
       id      short name for the link, small letters and hyphens
       type    "Low-rise", "High-rise" or "Commercial"
       stage   "available", "soon" or "completed"
       image   a picture in the img folder. Leave "" to show a drawing.
       rera    RERA number. Add it before a high-rise goes online.
       tour    true shows the 360 degree walkthrough
       looks   true shows the three interior looks
     The lines ending in Hi are the Hindi versions.                            */
  projects: [
    {
      id: "the-arches",
      name: "The Arches",            nameHi: "द आर्चेज़",
      sector: "Sector 24, Rohini",   sectorHi: "सेक्टर 24, रोहिणी",
      type: "Low-rise",
      stage: "available",
      status: "2 of 4 floors available", statusHi: "4 में से 2 फ्लोर उपलब्ध",
      rera: "",
      image: "img/arches-day.jpg",
      line: "Four homes, one to a floor, looking out on a park.",
      lineHi: "चार घर, हर मंज़िल पर एक, सामने पार्क।",
      facts: [
        ["4 bedrooms", "on every floor", "4 बेडरूम", "हर मंज़िल पर"],
        ["3 bathrooms", "two of them attached", "3 बाथरूम", "दो बेडरूम से जुड़े"],
        ["120 sq m", "plot", "120 वर्ग मीटर", "प्लॉट"],
        ["Lift", "and stilt parking", "लिफ्ट", "और स्टिल्ट पार्किंग"]
      ],
      tour: true,
      looks: true,
      gallery: [
        ["img/arches-evening.jpg", "The front in the evening", "शाम को सामने का हिस्सा"],
        ["img/dining.jpg", "Dining for six", "छह लोगों की डाइनिंग"],
        ["img/kitchen.jpg", "Kitchen", "रसोई"],
        ["img/bath.jpg", "Bathroom", "बाथरूम"]
      ]
    },
    {
      id: "the-regent",
      name: "The Regent",  nameHi: "द रीजेंट",
      sector: "Sector 24, Rohini",  sectorHi: "सेक्टर 24, रोहिणी",
      type: "Low-rise",
      stage: "soon",
      status: "Pre-launch, priority list open",  statusHi: "प्री-लॉन्च, प्राथमिकता सूची खुली",
      priority: {            // the priority list. Delete this part to close the list.
        taken: []            // floors already promised, e.g. [2] or [2, 4]. Only when it is true.
      },
      rera: "",
      image: "",
      line: "Four floors above stilt parking. Join early and see the plans first.",
      lineHi: "स्टिल्ट पार्किंग के ऊपर चार फ्लोर। पहले जुड़ें, प्लान सबसे पहले देखें।",
      facts: [
        ["Stilt + 4", "low-rise, with parking below", "स्टिल्ट + 4", "लो-राइज़, नीचे पार्किंग"],
        ["120 sq m", "plot", "120 वर्ग मीटर", "प्लॉट"]
      ],
      tour: false, looks: false, gallery: []
    },
    {
      id: "the-sovereign",
      name: "The Sovereign",  nameHi: "द सॉवरेन",
      sector: "Rohini",  sectorHi: "रोहिणी",
      type: "Low-rise",
      stage: "soon",
      status: "Upcoming",  statusHi: "जल्द आ रहा है",
      rera: "",
      image: "",
      line: "Four floors above stilt parking. Join early and see the plans first.",
      lineHi: "स्टिल्ट पार्किंग के ऊपर चार फ्लोर। पहले जुड़ें, प्लान सबसे पहले देखें।",
      facts: [
        ["Stilt + 4", "low-rise, with parking below", "स्टिल्ट + 4", "लो-राइज़, नीचे पार्किंग"]
      ],
      tour: false, looks: false, gallery: []
    },
    {
      id: "high-rise-one",
      name: "High-rise One",  nameHi: "हाई-राइज़ वन",
      sector: "Rohini",  sectorHi: "रोहिणी",
      type: "High-rise",
      stage: "soon",
      status: "Upcoming",  statusHi: "जल्द आ रहा है",
      rera: "",
      image: "",
      line: "New high-rise apartments in Rohini. Details to follow.",
      lineHi: "रोहिणी में नए हाई-राइज़ अपार्टमेंट। जानकारी जल्द।",
      facts: [
        ["High-rise", "apartments", "हाई-राइज़", "अपार्टमेंट"]
      ],
      tour: false, looks: false, gallery: []
    },
    {
      id: "the-monarch",
      name: "The Monarch",  nameHi: "द मोनार्क",
      sector: "Rohini",  sectorHi: "रोहिणी",
      type: "Low-rise",
      stage: "soon",
      status: "Upcoming",  statusHi: "जल्द आ रहा है",
      rera: "",
      image: "",
      line: "Four floors above stilt parking. Join early and see the plans first.",
      lineHi: "स्टिल्ट पार्किंग के ऊपर चार फ्लोर। पहले जुड़ें, प्लान सबसे पहले देखें।",
      facts: [
        ["Stilt + 4", "low-rise, with parking below", "स्टिल्ट + 4", "लो-राइज़, नीचे पार्किंग"]
      ],
      tour: false, looks: false, gallery: []
    },
    {
      id: "the-crest",
      name: "The Crest",  nameHi: "द क्रेस्ट",
      sector: "Rohini",  sectorHi: "रोहिणी",
      type: "Low-rise",
      stage: "soon",
      status: "Upcoming",  statusHi: "जल्द आ रहा है",
      rera: "",
      image: "",
      line: "Four floors above stilt parking. Join early and see the plans first.",
      lineHi: "स्टिल्ट पार्किंग के ऊपर चार फ्लोर। पहले जुड़ें, प्लान सबसे पहले देखें।",
      facts: [
        ["Stilt + 4", "low-rise, with parking below", "स्टिल्ट + 4", "लो-राइज़, नीचे पार्किंग"]
      ],
      tour: false, looks: false, gallery: []
    },
    {
      id: "high-rise-two",
      name: "High-rise Two",  nameHi: "हाई-राइज़ टू",
      sector: "Rohini",  sectorHi: "रोहिणी",
      type: "High-rise",
      stage: "soon",
      status: "Upcoming",  statusHi: "जल्द आ रहा है",
      rera: "",
      image: "",
      line: "New high-rise apartments in Rohini. Details to follow.",
      lineHi: "रोहिणी में नए हाई-राइज़ अपार्टमेंट। जानकारी जल्द।",
      facts: [
        ["High-rise", "apartments", "हाई-राइज़", "अपार्टमेंट"]
      ],
      tour: false, looks: false, gallery: []
    },
    {
      id: "the-heritage",
      name: "The Heritage",  nameHi: "द हेरिटेज",
      sector: "Rohini",  sectorHi: "रोहिणी",
      type: "Low-rise",
      stage: "soon",
      status: "Upcoming",  statusHi: "जल्द आ रहा है",
      rera: "",
      image: "",
      line: "Four floors above stilt parking. Join early and see the plans first.",
      lineHi: "स्टिल्ट पार्किंग के ऊपर चार फ्लोर। पहले जुड़ें, प्लान सबसे पहले देखें।",
      facts: [
        ["Stilt + 4", "low-rise, with parking below", "स्टिल्ट + 4", "लो-राइज़, नीचे पार्किंग"]
      ],
      tour: false, looks: false, gallery: []
    }
  ]
};
