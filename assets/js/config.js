/* =====================================================================
   PIN-ODOIS ENTERPRISE: EDIT YOUR WEBSITE HERE
   Change the words between the quote marks, save, and upload this file.
   Leave a value as "" and the site shows "Contact us" or hides the row.
   ===================================================================== */
window.SITE = {
  name: "PIN-ODOIS ENTERPRISE",
  whatsapp: "055 344 6446",
  phone: "055 577 7142",
  location: "Ablekuma, Accra, Ghana",
  hours: "",                 // e.g. "Monday to Saturday, 7am to 6pm"
  social: [],                // e.g. [{ name: "Facebook", url: "https://facebook.com/yourpage" }]

  /* MOULD CATALOGUE. Copy a whole { ... } block to add a new mould.
     category must be one of: Square, Rectangular, Circular, Decorative, Custom */
  moulds: [
    { name: "Square pillar moulds", category: "Square", photo: "many-pillars",
      about: "For the straight, four-sided pillars used in houses, shops and storey buildings.",
      sizes: "", quantity: "", price: "", duration: "" },
    { name: "Rectangular pillar moulds", category: "Rectangular", photo: "moulds-pair",
      about: "For pillars that are wider on one side, as shown on your building drawing.",
      sizes: "", quantity: "", price: "", duration: "" },
    { name: "Circular pillar moulds", category: "Circular", photo: "round-mould",
      about: "For smooth round pillars on verandas, porches and entrances.",
      sizes: "", quantity: "", price: "", duration: "" },
    { name: "Decorative pillar moulds", category: "Decorative", photo: "fluted",
      about: "For fluted pillars and shaped pillar heads that give the front of a building character.",
      sizes: "", quantity: "", price: "", duration: "" },
    { name: "Custom pillar moulds", category: "Custom", photo: "round-moulds-dusk",
      about: "Need a size or shape you cannot see here? Send us your drawing and we will tell you what is possible.",
      sizes: "", quantity: "", price: "", duration: "" }
  ],

  /* PRICES. Write a price such as "GH₵ 00 per mould", or leave "" */
  prices: [
    { name: "Daily rental",     note: "For a short pour",                      price: "" },
    { name: "Weekly rental",    note: "For work that goes floor by floor",     price: "" },
    { name: "Monthly rental",   note: "For longer building programmes",        price: "" },
    { name: "Bulk rental",      note: "For many moulds at the same time",      price: "" },
    { name: "Special projects", note: "For unusual sizes, shapes or timelines", price: "" }
  ],

  /* SERVICES. confirmed: false keeps a service off the website. */
  services: [
    { icon: "home",     name: "Residential projects",  text: "Moulds for the pillars of family houses, porches and boundary walls.", confirmed: true },
    { icon: "building", name: "Commercial buildings",  text: "Moulds for shops, offices, apartments and other storey buildings.",   confirmed: true },
    { icon: "layers",   name: "Bulk mould enquiries",  text: "Need many moulds at once? Send your list and your dates for one quote.", confirmed: true },
    { icon: "ruler",    name: "Help choosing a size",  text: "Send us your drawing or pillar sizes and we will help you pick the right mould.", confirmed: true },
    { icon: "wrench",   name: "Construction formwork solutions", text: "Formwork for slabs, beams and walls.", confirmed: false }
  ],

  /* OUR WORKS. group must be one of: Moulds in use, Square pillars, Round pillars, Decorative */
  works: [
    { photo: "round-mould",       w: 1200, h: 1344, group: "Moulds in use",  text: "A round mould beside a finished pillar" },
    { photo: "many-pillars",      w: 864,  h: 967,  group: "Square pillars", text: "Square pillars across an upper floor" },
    { photo: "fluted",            w: 809,  h: 864,  group: "Decorative",     text: "Fluted pillars on two floors" },
    { photo: "rooftop",           w: 864,  h: 1071, group: "Square pillars", text: "Finished pillars on a roof slab" },
    { photo: "round-moulds-dusk", w: 1044, h: 1519, group: "Moulds in use",  text: "Round moulds set up and propped" },
    { photo: "capital",           w: 559,  h: 994,  group: "Decorative",     text: "Round pillar with a shaped head" },
    { photo: "round-pillars",     w: 1128, h: 1248, group: "Round pillars",  text: "Four round pillars on a new base" },
    { photo: "moulds-pair",       w: 720,  h: 998,  group: "Moulds in use",  text: "Moulds in place behind finished pillars" },
    { photo: "town-pillar",       w: 864,  h: 1071, group: "Square pillars", text: "A square pillar above the town" },
    { photo: "roadside",          w: 549,  h: 507,  group: "Square pillars", text: "A row of pillars seen from the road" },
    { photo: "wet-slab",          w: 720,  h: 972,  group: "Square pillars", text: "New pillars and a mould after rain" },
    { photo: "palms-row",         w: 761,  h: 921,  group: "Square pillars", text: "Pillars ready for the next floor" },
    { photo: "moulds-street",     w: 533,  h: 883,  group: "Moulds in use",  text: "Moulds braced with timber" }
  ],

  /* REVIEWS. The section appears only when you add real ones:
     { quote: "What the customer said", name: "Customer name", project: "House at ..." } */
  reviews: []
};
