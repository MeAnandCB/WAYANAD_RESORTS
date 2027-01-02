// Places shown on /explore. Text is kept in both languages; Malayalam is the default.
// Photos are from Wikimedia Commons: keep the author and licence with each image.
export type Lang = "ml" | "en";
export type Text = Record<Lang, string>;

export const categories = {
  waterfall: { ml: "വെള്ളച്ചാട്ടം", en: "Waterfalls" },
  trek: { ml: "ട്രെക്കിങ്", en: "Treks" },
  view: { ml: "കാഴ്ചകൾ", en: "View points" },
  water: { ml: "തടാകം & ഡാം", en: "Lakes & dams" },
  wildlife: { ml: "കാട്", en: "Wild" },
  history: { ml: "ചരിത്രം", en: "Heritage" },
  story: { ml: "കഥകൾ", en: "Stories" },
} satisfies Record<string, Text>;

export type Category = keyof typeof categories;

export type Place = {
  slug: string;
  category: Category;
  name: Text;
  near: Text;
  tagline: Text;
  speciality: Text;
  /** Left out when there is no story we can stand behind. */
  story?: Text;
  tip: Text;
  /** The story is folklore rather than recorded history. */
  legend?: boolean;
  /** Commons photos carry their credit; leave it out only for photos supplied by us. */
  images: { src: string; author?: string; license?: string; source?: string }[];
};

export const places: Place[] = [
  {
    "slug": "chembra-peak",
    "category": "trek",
    "name": {
      "ml": "ചെമ്പ്ര മല",
      "en": "Chembra Peak"
    },
    "near": {
      "ml": "മേപ്പാടി",
      "en": "Meppadi"
    },
    "tagline": {
      "ml": "ഹൃദയത്തിന്റെ ആകൃതിയിലുള്ള തടാകമുള്ള മല",
      "en": "The mountain with a heart-shaped lake"
    },
    "speciality": {
      "ml": "ഏകദേശം 2100 മീറ്റർ ഉയരമുള്ള, വയനാട്ടിലെ ഏറ്റവും ഉയർന്ന കൊടുമുടി. പുൽമേടുകളിലൂടെയുള്ള നടത്തവും വഴിമധ്യേയുള്ള 'ഹൃദയസരസ്സും' ആണ് പ്രധാന ആകർഷണം.",
      "en": "At about 2,100 metres this is the highest peak in Wayanad. The walk across open grassland and the heart-shaped lake on the way are the highlights."
    },
    "story": {
      "ml": "ഹൃദയത്തിന്റെ രൂപമുള്ള ഈ കുഞ്ഞു തടാകം ഒരു വേനലിലും വറ്റാറില്ല എന്നാണ് നാട്ടുകാർ പറയുന്നത്. അതുകൊണ്ടുതന്നെ സഞ്ചാരികൾക്ക് ഇതൊരു സ്നേഹത്തിന്റെ അടയാളമാണ്.",
      "en": "Local people say this little heart never dries up, even at the height of summer, and travellers have made it a symbol of love."
    },
    "tip": {
      "ml": "വനം വകുപ്പിന്റെ അനുമതി നിർബന്ധം. ദിവസേന പ്രവേശനം പരിമിതമായതിനാൽ രാവിലെ നേരത്തേ എത്തുക.",
      "en": "A Forest Department permit is required. Daily entry is limited, so arrive early."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/chembra-peak-1.jpg",
        "author": "Ravi Dwivedi",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chembra_Peak_Heart_Lake.jpg"
      },
      {
        "src": "/images/explore/chembra-peak-2.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:En_Ooru_-_Chembra_Peak_View.jpg"
      }
    ]
  },
  {
    "slug": "kurumbalakotta",
    "category": "view",
    "name": {
      "ml": "കുറുമ്പാലക്കോട്ട",
      "en": "Kurumbalakotta Viewpoint"
    },
    "near": {
      "ml": "കൽപ്പറ്റ",
      "en": "Kalpetta"
    },
    "tagline": {
      "ml": "മേഘക്കടലിനു മുകളിലെ സൂര്യോദയം",
      "en": "Sunrise above a sea of clouds"
    },
    "speciality": {
      "ml": "വയനാടിന്റെ വലിയൊരു ഭാഗം ഒറ്റനോട്ടത്തിൽ കാണാവുന്ന ഒറ്റക്കുന്ന്. ചെറിയ ട്രെക്കിങ് മതി മുകളിലെത്താൻ, അതിരാവിലെ താഴെ മഞ്ഞ് കടൽപോലെ പരന്നുകിടക്കും.",
      "en": "A lone hill with a view over a wide stretch of Wayanad. A short trek takes you to the top, where early mornings often show mist spread below like a sea."
    },
    "tip": {
      "ml": "സൂര്യോദയത്തിന് മുമ്പേ കയറിത്തുടങ്ങുക. ടോർച്ചും വെള്ളവും കരുതുക.",
      "en": "Start climbing before sunrise. Carry a torch and water."
    },
    "images": [
      {
        "src": "/images/explore/kurumbalakotta-1.jpg",
        "author": "Thameemkottayil",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kurumbalakotta_hillock_03.jpg"
      },
      {
        "src": "/images/explore/kurumbalakotta-2.jpg",
        "author": "Thameemkottayil",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kurumbalakotta_hillock_05.jpg"
      }
    ]
  },
  {
    "slug": "lakkidi-view-point",
    "category": "view",
    "name": {
      "ml": "ലക്കിടി വ്യൂ പോയിന്റ്",
      "en": "Lakkidi View Point"
    },
    "near": {
      "ml": "വൈത്തിരി",
      "en": "Vythiri"
    },
    "tagline": {
      "ml": "വയനാടിന്റെ കവാടം, ഒമ്പത് ഹെയർപിൻ വളവുകൾ",
      "en": "The gateway to Wayanad, above nine hairpin bends"
    },
    "speciality": {
      "ml": "താമരശ്ശേരി ചുരത്തിന്റെ മുകളറ്റത്തുനിന്ന് താഴ്‌വരയും വളഞ്ഞുപുളഞ്ഞ റോഡും കാണാം. മഞ്ഞും മഴയും വന്നാൽ കാഴ്ച സ്വപ്നതുല്യം.",
      "en": "From the top of the Thamarassery pass you look down on the valley and the winding road. With mist and rain it is like a dream."
    },
    "story": {
      "ml": "കേരളത്തിൽ ഏറ്റവും കൂടുതൽ മഴ ലഭിക്കുന്ന ഇടങ്ങളിലൊന്നാണ് ലക്കിടി. കോഴിക്കോട്ടുനിന്ന് വരുന്ന സഞ്ചാരികളെ വയനാട് ആദ്യം വരവേൽക്കുന്നത് ഇവിടെയാണ്.",
      "en": "Lakkidi is one of the rainiest places in Kerala, and it is where Wayanad first greets travellers coming from Kozhikode."
    },
    "tip": {
      "ml": "അതിരാവിലെ കോടമഞ്ഞ് കാണാം. കുരങ്ങന്മാർക്ക് ഭക്ഷണം കൊടുക്കരുത്.",
      "en": "Come early for the mist. Do not feed the monkeys."
    },
    "images": [
      {
        "src": "/images/explore/lakkidi-view-point-1.jpg",
        "author": "Keerikkadanjose",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:View_point_of_Thamarassery_Churam.jpg"
      },
      {
        "src": "/images/explore/lakkidi-view-point-2.jpg",
        "author": "Arjungop",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Thamarassery_Churam_Viewpoint.jpg"
      }
    ]
  },
  {
    "slug": "phantom-rock",
    "category": "view",
    "name": {
      "ml": "ഫാന്റം റോക്ക്",
      "en": "Phantom Rock"
    },
    "near": {
      "ml": "അമ്പലവയൽ",
      "en": "Ambalavayal"
    },
    "tagline": {
      "ml": "പ്രകൃതി കൊത്തിയ കൽശില്പം",
      "en": "A sculpture shaped by nature"
    },
    "speciality": {
      "ml": "ഒന്നിനുമേൽ ഒന്നായി നിൽക്കുന്ന കൂറ്റൻ പാറകൾ വിചിത്രമായ ഒരു രൂപം തീർക്കുന്നു. ഫോട്ടോഗ്രാഫർമാരുടെയും ചെറു ട്രെക്കിങ്ങുകാരുടെയും ഇഷ്ട ഇടം.",
      "en": "Massive rocks balanced on one another make a strange shape. Photographers and short-walk trekkers love it."
    },
    "story": {
      "ml": "പ്രത്യേക കോണിൽ നിന്ന് നോക്കുമ്പോൾ ഒരു തലയുടെ രൂപം തോന്നുന്നതുകൊണ്ടാണ് ഈ പേര് വീണത്. ആരും കൊത്തിയതല്ല, കാറ്റും മഴയും കാലവും ചേർന്ന് ഉണ്ടാക്കിയതാണ്.",
      "en": "Seen from the right angle it looks like a head, which gave it the name. No one carved it; wind, rain and time did."
    },
    "tip": {
      "ml": "എടക്കൽ ഗുഹയ്ക്ക് അടുത്താണ്. പാറകളിൽ കയറുമ്പോൾ സൂക്ഷിക്കുക.",
      "en": "Close to Edakkal Caves. Take care on the rocks."
    },
    "images": [
      {
        "src": "/images/explore/phantom-rock-1.jpg",
        "author": "നിരക്ഷരൻ",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Phantom_Rock_-_Wayanad.jpg"
      },
      {
        "src": "/images/explore/phantom-rock-2.jpg",
        "author": "Kaippally",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Phantom_Rock_Aerial_shot.jpg"
      }
    ]
  },
  {
    "slug": "chirapullu-peak",
    "category": "trek",
    "name": {
      "ml": "ചിറപ്പുല്ല് മല",
      "en": "Chirapullu Peak"
    },
    "near": {
      "ml": "വെള്ളമുണ്ട, മാനന്തവാടി",
      "en": "Vellamunda, Mananthavady"
    },
    "tagline": {
      "ml": "തിരക്കില്ലാത്തൊരു മലകയറ്റം",
      "en": "A quieter climb, away from the crowds"
    },
    "speciality": {
      "ml": "കാടും പാറക്കെട്ടുകളും പുൽമേടുകളും കടന്നുള്ള ട്രെക്കിങ്. വഴിയിലെ വ്യൂ പോയിന്റുകളിൽനിന്ന് വയനാടൻ താഴ്‌വരകളും മലനിരകളും കാണാം. ചെമ്പ്രയെക്കാൾ ശാന്തമാണ്; ഇടത്തരം ബുദ്ധിമുട്ട്, ചിലയിടത്ത് കുത്തനെയുള്ള കയറ്റമുണ്ട്.",
      "en": "A trek through forest, rocky slopes and grassland, with viewpoints over the valleys and hills of Wayanad. It is quieter than Chembra and moderately hard, with some steep stretches."
    },
    "tip": {
      "ml": "പ്രവേശനം, ബുക്കിങ്, സമയം എന്നിവ വനം വകുപ്പിൽ ഉറപ്പാക്കുക. അര ദിവസം കരുതുക, വെള്ളവും ഭക്ഷണവും കൂടെ വേണം. കനത്ത മഴക്കാലത്ത് വഴി അടച്ചേക്കാം; സെപ്റ്റംബർ–മാർച്ച് ആണ് നല്ല സമയം.",
      "en": "Confirm entry, booking and timings with the Forest Department. Allow half a day and carry water and food. The trail may close in heavy monsoon; September to March is the better season."
    },
    "images": [
      { "src": "/images/explore/chirapullu-peak-1.jpg" },
      { "src": "/images/explore/chirapullu-peak-2.jpg" },
      { "src": "/images/explore/chirapullu-peak-3.jpg" }
    ]
  },
  {
    "slug": "banasura-hill",
    "category": "trek",
    "name": {
      "ml": "ബാണാസുര മല",
      "en": "Banasura Hill"
    },
    "near": {
      "ml": "പടിഞ്ഞാറത്തറ",
      "en": "Padinjarathara"
    },
    "tagline": {
      "ml": "വയനാടിന്റെ തലയെടുപ്പുള്ള മലനിരകളിലൊന്ന്",
      "en": "One of Wayanad's proudest ridges"
    },
    "speciality": {
      "ml": "പുൽമേടുകളും ചോലക്കാടുകളും നിറഞ്ഞ ഉയരമുള്ള മല. മുകളിൽനിന്ന് ബാണാസുര സാഗർ ജലാശയത്തിന്റെ വിശാലമായ കാഴ്ച കാണാം.",
      "en": "A high hill of grassland and shola forest, with wide views down to the Banasura Sagar reservoir."
    },
    "story": {
      "ml": "മഹാബലിയുടെ മകനായ ബാണാസുരൻ ഈ മലയിൽ തപസ്സു ചെയ്തു എന്നാണ് ഐതിഹ്യം. അങ്ങനെയാണ് മലയ്ക്ക് ആ പേര് കിട്ടിയത്.",
      "en": "Legend says Banasura, son of King Mahabali, did penance on this mountain, which is how it got its name."
    },
    "tip": {
      "ml": "വനം വകുപ്പിന്റെ അനുമതിയും ഗൈഡും ആവശ്യമാണ്.",
      "en": "You need Forest Department permission and a guide."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/banasura-hill-1.jpg",
        "author": "Seena Vinay",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Banasura_Hill.jpg"
      },
      {
        "src": "/images/explore/banasura-hill-2.jpg",
        "author": "Dhruvaraj S",
        "license": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Banasuran_Hills.jpg"
      }
    ]
  },
  {
    "slug": "brahmagiri-hills",
    "category": "trek",
    "name": {
      "ml": "ബ്രഹ്മഗിരി മലനിരകൾ",
      "en": "Brahmagiri Hills"
    },
    "near": {
      "ml": "തിരുനെല്ലി",
      "en": "Thirunelli"
    },
    "tagline": {
      "ml": "കേരള–കർണാടക അതിർത്തിയിലെ പച്ചമലനിര",
      "en": "Green ridges on the Kerala–Karnataka border"
    },
    "speciality": {
      "ml": "കാടും പുൽമേടും താണ്ടിയുള്ള ട്രെക്കിങ്ങിന് പേരുകേട്ട മലനിര. വഴിയിൽ അപൂർവ പക്ഷികളെയും വന്യജീവികളെയും കണ്ടേക്കാം.",
      "en": "A range known for treks through forest and grassland, where you may see uncommon birds and wildlife."
    },
    "story": {
      "ml": "ബ്രഹ്മാവ് ഈ മലയിൽ യാഗം നടത്തി എന്ന വിശ്വാസത്തിൽ നിന്നാണ് 'ബ്രഹ്മഗിരി' എന്ന പേര്.",
      "en": "The name Brahmagiri comes from the belief that Brahma performed a sacrifice on these hills."
    },
    "tip": {
      "ml": "അനുമതിയും അംഗീകൃത ഗൈഡും നിർബന്ധം. ദീർഘമായ നടത്തമാണ്.",
      "en": "A permit and an authorised guide are required. It is a long walk."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/brahmagiri-hills-1.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Thirunelli_to_Brahmagiri_Peak_trekking_-_40498kgb25_(577).jpg"
      },
      {
        "src": "/images/explore/brahmagiri-hills-2.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Thirunelli_to_Brahmagiri_Peak_trekking_-_40498kgb25_(240).jpg"
      }
    ]
  },
  {
    "slug": "neelimala",
    "category": "view",
    "name": {
      "ml": "നീലിമല വ്യൂ പോയിന്റ്",
      "en": "Neelimala Viewpoint"
    },
    "near": {
      "ml": "വടുവൻചാൽ",
      "en": "Vaduvanchal"
    },
    "tagline": {
      "ml": "മീൻമുട്ടി വെള്ളച്ചാട്ടം ദൂരെനിന്ന് കാണാം",
      "en": "Look across to Meenmutty Falls"
    },
    "speciality": {
      "ml": "ട്രെക്കിങ്ങിലൂടെ എത്തുന്ന ഈ മലമുകളിൽനിന്ന് താഴ്‌വരകളും മീൻമുട്ടി വെള്ളച്ചാട്ടവും കാണാം.",
      "en": "Reached on foot, this hilltop looks out over the valleys and across to Meenmutty Falls."
    },
    "tip": {
      "ml": "നടക്കാൻ നല്ല ചെരുപ്പ് ധരിക്കുക. കോടമഞ്ഞുള്ളപ്പോൾ കാഴ്ച മറയും.",
      "en": "Wear good walking shoes. Mist can hide the view."
    },
    "images": []
  },
  {
    "slug": "sunrise-valley",
    "category": "view",
    "name": {
      "ml": "സൺറൈസ് വാലി",
      "en": "Sunrise Valley Viewpoint"
    },
    "near": {
      "ml": "വടുവൻചാൽ",
      "en": "Vaduvanchal"
    },
    "tagline": {
      "ml": "ഉദയവും അസ്തമയവും കാണാൻ ഒരിടം",
      "en": "A place for sunrise and sunset"
    },
    "speciality": {
      "ml": "മലനിരകളും താഴ്‌വരയും ഒന്നിച്ചു കാണാവുന്ന ശാന്തമായ വ്യൂ പോയിന്റ്. പ്രഭാതത്തിലെയും സന്ധ്യയിലെയും വെളിച്ചം അതിമനോഹരം.",
      "en": "A quiet viewpoint over hills and valley, at its loveliest in morning and evening light."
    },
    "tip": {
      "ml": "ഇരുട്ടും മുമ്പ് മടങ്ങുക.",
      "en": "Head back before dark."
    },
    "images": []
  },
  {
    "slug": "900-kandi",
    "category": "view",
    "name": {
      "ml": "തൊള്ളായിരം കണ്ടി",
      "en": "900 Kandi"
    },
    "near": {
      "ml": "മേപ്പാടി",
      "en": "Meppadi"
    },
    "tagline": {
      "ml": "കാടിനു നടുവിലെ സാഹസിക ഇടം",
      "en": "Adventure in the middle of the forest"
    },
    "speciality": {
      "ml": "ഏലത്തോട്ടങ്ങളും കാടും അതിരിടുന്ന ഉയർന്ന പ്രദേശം. ജീപ്പ് യാത്രയും ഗ്ലാസ് ബ്രിഡ്ജും സഞ്ചാരികളെ ആകർഷിക്കുന്നു.",
      "en": "High country edged by cardamom plantations and forest. Jeep rides and a glass bridge draw visitors."
    },
    "tip": {
      "ml": "വഴി ദുർഘടമാണ്, ജീപ്പാണ് നല്ലത്. ഗ്ലാസ് ബ്രിഡ്ജ് തുറന്നിട്ടുണ്ടോ എന്ന് മുൻകൂട്ടി ചോദിക്കുക.",
      "en": "The road is rough, so go by jeep. Ask ahead whether the glass bridge is open."
    },
    "images": [
      {
        "src": "/images/explore/900-kandi-1.jpg",
        "author": "SijiR",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:View_from_900_kandi_IMG20260126154406.jpg"
      },
      {
        "src": "/images/explore/900-kandi-2.jpg",
        "author": "SijiR",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:View_from_900_kandi_IMG20260126154414.jpg"
      }
    ]
  },
  {
    "slug": "cheengeri-hills",
    "category": "trek",
    "name": {
      "ml": "ചീങ്ങേരി മല",
      "en": "Cherengeri (Cheengeri) Hills"
    },
    "near": {
      "ml": "അമ്പലവയൽ",
      "en": "Ambalavayal"
    },
    "tagline": {
      "ml": "പാറപ്പുറത്തെ പുലരി",
      "en": "Morning on the rock"
    },
    "speciality": {
      "ml": "പാറക്കെട്ടുകൾ നിറഞ്ഞ മലമുകളിലേക്കുള്ള ചെറിയ ട്രെക്കിങ്. മുകളിൽനിന്ന് ചുറ്റുമുള്ള ഗ്രാമങ്ങളുടെയും ജലാശയത്തിന്റെയും കാഴ്ച.",
      "en": "A short trek up a rocky hill, with views over the surrounding villages and water."
    },
    "tip": {
      "ml": "വെയിൽ മൂക്കും മുമ്പ് കയറുക. പ്രവേശനാനുമതി ഉറപ്പാക്കുക.",
      "en": "Climb before the sun gets strong, and check that entry is allowed."
    },
    "images": []
  },
  {
    "slug": "soochipara-falls",
    "category": "waterfall",
    "name": {
      "ml": "സൂചിപ്പാറ വെള്ളച്ചാട്ടം",
      "en": "Soochipara Falls"
    },
    "near": {
      "ml": "മേപ്പാടി",
      "en": "Meppadi"
    },
    "tagline": {
      "ml": "സൂചിമുനപോലുള്ള പാറയിൽ നിന്ന് കുതിക്കുന്ന വെള്ളം",
      "en": "Water leaping beside a needle-shaped rock"
    },
    "speciality": {
      "ml": "മൂന്നു തട്ടുകളായി താഴേക്ക് പതിക്കുന്ന വെള്ളച്ചാട്ടം. തേയിലത്തോട്ടങ്ങളിലൂടെയും കാടിലൂടെയും നടന്നുവേണം എത്താൻ.",
      "en": "The falls drop in three stages. You reach them on foot through tea estates and forest."
    },
    "story": {
      "ml": "അടുത്തുള്ള കൂർത്ത പാറയിൽ നിന്നാണ് 'സൂചിപ്പാറ' എന്ന പേര്. ഇംഗ്ലീഷിൽ 'സെന്റിനൽ റോക്ക്' എന്നും വിളിക്കുന്നു. ഇവിടത്തെ വെള്ളം ഒടുവിൽ ചാലിയാറിൽ ചേരുന്നു.",
      "en": "The pointed rock nearby gives it the name 'Soochipara', the needle rock. It is also called Sentinel Rock. Its water finally joins the Chaliyar river."
    },
    "tip": {
      "ml": "മഴക്കാലത്ത് പ്രവേശനം നിർത്താറുണ്ട്. പാറകളിൽ വഴുക്കലുണ്ടാകും, ശ്രദ്ധിക്കുക.",
      "en": "Entry is often stopped in the monsoon. The rocks are slippery."
    },
    "images": [
      {
        "src": "/images/explore/soochipara-falls-1.jpg",
        "author": "Jaseem Hamza",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Soochipara_Waterfalls,_wayanad_-_panoramio.jpg"
      },
      {
        "src": "/images/explore/soochipara-falls-2.jpg",
        "author": "Samadolfo",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Soochipara1.jpg"
      }
    ]
  },
  {
    "slug": "kanthanpara-falls",
    "category": "waterfall",
    "name": {
      "ml": "കാന്തൻപാറ വെള്ളച്ചാട്ടം",
      "en": "Kanthanpara Waterfalls"
    },
    "near": {
      "ml": "മേപ്പാടി",
      "en": "Meppadi"
    },
    "tagline": {
      "ml": "കുടുംബത്തോടൊപ്പം എളുപ്പത്തിൽ എത്താവുന്ന ജലപാതം",
      "en": "An easy waterfall for families"
    },
    "speciality": {
      "ml": "പാറക്കെട്ടിലൂടെ ചിതറി വീഴുന്ന ഭംഗിയുള്ള വെള്ളച്ചാട്ടം. അധികം നടക്കാതെ എത്താം.",
      "en": "A pretty fall spilling over broad rock, reached without much walking."
    },
    "tip": {
      "ml": "പാറകളിൽ വഴുക്കലുണ്ട്. മഴക്കാലത്ത് വെള്ളത്തിൽ ഇറങ്ങരുത്.",
      "en": "The rocks are slippery. Stay out of the water in the monsoon."
    },
    "images": [
      {
        "src": "/images/explore/kanthanpara-falls-1.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wayanad_-_Kanthanpara_Waterfalls_-_1.jpg"
      },
      {
        "src": "/images/explore/kanthanpara-falls-2.jpg",
        "author": "Ravi Dwivedi",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kanthanpara_Waterfalls,_Wayanad.jpg"
      }
    ]
  },
  {
    "slug": "meenmutty-falls",
    "category": "waterfall",
    "name": {
      "ml": "മീൻമുട്ടി വെള്ളച്ചാട്ടം",
      "en": "Meenmutty Falls"
    },
    "near": {
      "ml": "വടുവൻചാൽ",
      "en": "Vaduvanchal"
    },
    "tagline": {
      "ml": "കാടിനുള്ളിലെ കൂറ്റൻ ജലപാതം",
      "en": "A great cascade deep in the forest"
    },
    "speciality": {
      "ml": "ഏകദേശം 300 മീറ്റർ ഉയരത്തിൽ നിന്ന് പല തട്ടുകളായി പതിക്കുന്ന, വയനാട്ടിലെ ഏറ്റവും വലിയ വെള്ളച്ചാട്ടങ്ങളിലൊന്ന്. സാഹസിക ട്രെക്കിങ് ഇഷ്ടപ്പെടുന്നവർക്കുള്ളതാണ്.",
      "en": "One of the biggest falls in Wayanad, coming down about 300 metres in several stages. It suits people who enjoy an adventurous trek."
    },
    "story": {
      "ml": "'മീൻ മുട്ടി' എന്നാൽ മീനിന്റെ വഴി മുട്ടുന്ന ഇടം. പുഴയിലൂടെ മുകളിലേക്ക് നീന്തിവരുന്ന മീനുകൾക്ക് ഈ വലിയ ചാട്ടം കടക്കാനാവില്ല, അങ്ങനെയാണ് ഈ പേര്.",
      "en": "'Meenmutty' means the place where the fish are blocked: fish swimming upstream cannot get past this drop."
    },
    "tip": {
      "ml": "ഗൈഡ് കൂടെയില്ലാതെ പോകരുത്. പോകുംമുമ്പ് പ്രവേശനമുണ്ടോ എന്ന് ഉറപ്പാക്കുക.",
      "en": "Do not go without a guide, and check that entry is open before you set out."
    },
    "images": [
      {
        "src": "/images/explore/meenmutty-falls-1.jpg",
        "author": "Anil R.V",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Meenmutty_Waterfalls_III_-_panoramio.jpg"
      },
      {
        "src": "/images/explore/meenmutty-falls-2.jpg",
        "author": "Anantharamvanchiprakash",
        "license": "Public domain",
        "source": "https://commons.wikimedia.org/wiki/File:Meenmutty_Falls_Wayanad.JPG"
      }
    ]
  },
  {
    "slug": "chethalayam-falls",
    "category": "waterfall",
    "name": {
      "ml": "ചേതലയം വെള്ളച്ചാട്ടം",
      "en": "Chethalayam Waterfalls"
    },
    "near": {
      "ml": "സുൽത്താൻ ബത്തേരി",
      "en": "Sultan Bathery"
    },
    "tagline": {
      "ml": "കാട്ടുവഴിയിലൂടെ ഒരു ജലയാത്ര",
      "en": "A forest walk to water"
    },
    "speciality": {
      "ml": "കാടിനുള്ളിലെ സീസണൽ വെള്ളച്ചാട്ടം. പക്ഷികളും പൂമ്പാറ്റകളും നിറഞ്ഞ വഴിയിലൂടെ നടന്നെത്തണം.",
      "en": "A seasonal fall inside the forest, reached by a walk alive with birds and butterflies."
    },
    "tip": {
      "ml": "ഫോറസ്റ്റ് റേഞ്ച് ഓഫീസിന്റെ അനുമതി വേണം. ആനയിറങ്ങുന്ന വഴിയായതിനാൽ ഗൈഡിനെ കൂട്ടുക. വേനലിൽ വെള്ളം വറ്റും.",
      "en": "You need a pass from the forest range office. Elephants use the area, so take a guide. The fall dries up in summer."
    },
    "images": []
  },
  {
    "slug": "banasura-sagar",
    "category": "water",
    "name": {
      "ml": "ബാണാസുര സാഗർ",
      "en": "Banasura Sagar Dam"
    },
    "near": {
      "ml": "പടിഞ്ഞാറത്തറ",
      "en": "Padinjarathara"
    },
    "tagline": {
      "ml": "മണ്ണുകൊണ്ട് കെട്ടിയ ഭീമൻ അണക്കെട്ട്",
      "en": "A giant dam built of earth"
    },
    "speciality": {
      "ml": "ഇന്ത്യയിലെ ഏറ്റവും വലിയ മണ്ണണക്കെട്ടായി അറിയപ്പെടുന്നു. മലകൾക്കിടയിലെ ജലാശയവും അതിൽ പൊങ്ങിനിൽക്കുന്ന കൊച്ചു ദ്വീപുകളും മനോഹരമായ കാഴ്ചയാണ്. സ്പീഡ് ബോട്ട് സവാരിയും ഉണ്ട്.",
      "en": "Known as India's largest earth dam. The reservoir between the hills, dotted with small islands, is a lovely sight, and there are speedboat rides."
    },
    "story": {
      "ml": "മഹാബലിയുടെ മകനായ ബാണാസുരൻ ഇവിടുത്തെ മലമുകളിൽ തപസ്സു ചെയ്തു എന്നാണ് ഐതിഹ്യം. ആ പേരാണ് മലയ്ക്കും അണക്കെട്ടിനും കിട്ടിയത്.",
      "en": "Legend says Banasura, son of King Mahabali, did penance on the mountain here. Both the hill and the dam carry the name."
    },
    "tip": {
      "ml": "വൈകുന്നേരത്തെ വെളിച്ചത്തിൽ കാഴ്ച ഏറ്റവും മനോഹരം. ബോട്ടിങ് കാലാവസ്ഥയനുസരിച്ച് മാറാം.",
      "en": "The view is best in evening light. Boating depends on the weather."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/banasura-sagar-1.jpg",
        "author": "Dinesh Valke from Thane, India",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:View_from_Banasura_Sagar_Dam_(49110376212).jpg"
      },
      {
        "src": "/images/explore/banasura-sagar-2.jpg",
        "author": "Dinesh Valke from Thane, India",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:View_from_Banasura_Sagar_Dam_(49110374682).jpg"
      }
    ]
  },
  {
    "slug": "karapuzha-dam",
    "category": "water",
    "name": {
      "ml": "കാരാപ്പുഴ അണക്കെട്ട്",
      "en": "Karapuzha Dam"
    },
    "near": {
      "ml": "കൽപ്പറ്റ",
      "en": "Kalpetta"
    },
    "tagline": {
      "ml": "വെള്ളവും പൂന്തോട്ടവും സാഹസികതയും",
      "en": "Water, gardens and adventure"
    },
    "speciality": {
      "ml": "വിശാലമായ ജലാശയത്തിനരികിൽ പൂന്തോട്ടവും കുട്ടികളുടെ പാർക്കും സിപ്പ്‌ലൈൻ പോലുള്ള സാഹസിക വിനോദങ്ങളും. കുടുംബത്തോടൊപ്പം ഒരു വൈകുന്നേരത്തിന് നല്ല ഇടം.",
      "en": "Beside a wide reservoir are gardens, a children's park and rides such as a zipline. A good spot for a family evening."
    },
    "story": {
      "ml": "കബനിയുടെ കൈവഴിയായ കാരാപ്പുഴയിൽ ജലസേചനത്തിനായി കെട്ടിയ മണ്ണണക്കെട്ടാണിത്. കൃഷിക്ക് വെള്ളം നൽകുന്ന ഇടം പിന്നീട് സഞ്ചാരികളുടെ പ്രിയ കേന്ദ്രമായി.",
      "en": "An earth dam built for irrigation on the Karapuzha, a tributary of the Kabini. What began as water for farms became a favourite outing."
    },
    "tip": {
      "ml": "സാഹസിക റൈഡുകൾക്ക് പ്രത്യേകം ടിക്കറ്റ് എടുക്കണം.",
      "en": "Adventure rides are ticketed separately."
    },
    "images": [
      {
        "src": "/images/explore/karapuzha-dam-1.jpg",
        "author": "Soumendra Kumar Sahoo",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Karapuzha_dam,_Wayanad.jpg"
      },
      {
        "src": "/images/explore/karapuzha-dam-2.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Karapuzha_Dam_Reservoir.jpg"
      }
    ]
  },
  {
    "slug": "pookode-lake",
    "category": "water",
    "name": {
      "ml": "പൂക്കോട് തടാകം",
      "en": "Pookode Lake"
    },
    "near": {
      "ml": "വൈത്തിരി",
      "en": "Vythiri"
    },
    "tagline": {
      "ml": "കാടിനു നടുവിലെ ശാന്തമായ നീലത്തടാകം",
      "en": "A quiet lake held by forest"
    },
    "speciality": {
      "ml": "ചുറ്റും നിത്യഹരിത വനങ്ങളുള്ള പ്രകൃതിദത്ത ശുദ്ധജല തടാകം. പെഡൽ ബോട്ടിങ്ങും തടാകക്കരയിലൂടെയുള്ള നടത്തവും കുടുംബങ്ങൾക്ക് ഏറെ ഇഷ്ടം.",
      "en": "A natural freshwater lake ringed by evergreen forest. Pedal boats and the walk around the shore make it a family favourite."
    },
    "story": {
      "ml": "തടാകത്തിലെ നീലയാമ്പലുകളും അപൂർവ ശുദ്ധജല മത്സ്യങ്ങളുമാണ് ഇവിടത്തെ കൗതുകം. കബനി നദിയിലേക്കൊഴുകുന്ന ഒരു കൈവഴി തുടങ്ങുന്നതും ഇവിടെനിന്നാണ്.",
      "en": "Its blue water lilies and uncommon freshwater fish draw the curious. A stream that feeds the Kabini river also starts here."
    },
    "tip": {
      "ml": "ചുരം കയറി വരുമ്പോൾ ആദ്യം കാണാവുന്ന ഇടങ്ങളിൽ ഒന്ന്. അവധി ദിവസങ്ങളിൽ തിരക്ക് കൂടും.",
      "en": "An easy first stop after climbing the ghat road. It gets crowded on holidays."
    },
    "images": [
      {
        "src": "/images/explore/pookode-lake-1.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wayanad_-_Pookode_Lake_-_3.jpg"
      },
      {
        "src": "/images/explore/pookode-lake-2.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wayanad_-_Pookode_Lake_-_2.jpg"
      }
    ]
  },
  {
    "slug": "karlad-lake",
    "category": "water",
    "name": {
      "ml": "കർലാട് തടാകം",
      "en": "Karlad Lake"
    },
    "near": {
      "ml": "പടിഞ്ഞാറത്തറ",
      "en": "Padinjarathara"
    },
    "tagline": {
      "ml": "സാഹസിക വിനോദങ്ങളുടെ തടാകക്കര",
      "en": "A lakeside made for adventure"
    },
    "speciality": {
      "ml": "വയനാട്ടിലെ വലിയ ശുദ്ധജല തടാകങ്ങളിലൊന്ന്. ബോട്ടിങ്ങും കയാക്കിങ്ങും സിപ്പ്‌ലൈനും ഇവിടെയുണ്ട്.",
      "en": "One of Wayanad's larger freshwater lakes, with boating, kayaking and a zipline."
    },
    "tip": {
      "ml": "ഓരോ വിനോദത്തിനും പ്രത്യേകം ടിക്കറ്റ് ഉണ്ടാകാം.",
      "en": "Activities may be ticketed separately."
    },
    "images": [
      {
        "src": "/images/explore/karlad-lake-1.jpg",
        "author": "Nandhinikandhasamy",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Karlad_lake.jpg"
      },
      {
        "src": "/images/explore/karlad-lake-2.jpg",
        "author": "Stalinsunnykvj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wayanad_Adventure_Camp_Karalad_Lake.jpg"
      }
    ]
  },
  {
    "slug": "kuruva-island",
    "category": "wildlife",
    "name": {
      "ml": "കുറുവ ദ്വീപ്",
      "en": "Kuruva Island"
    },
    "near": {
      "ml": "മാനന്തവാടി",
      "en": "Mananthavady"
    },
    "tagline": {
      "ml": "കബനി നദിയിലെ ആൾപ്പാർപ്പില്ലാത്ത പച്ചത്തുരുത്തുകൾ",
      "en": "Uninhabited green islands in the Kabini"
    },
    "speciality": {
      "ml": "കബനി നദിയിൽ ചിതറിക്കിടക്കുന്ന ചെറുദ്വീപുകളുടെ കൂട്ടം. അപൂർവ സസ്യങ്ങളും പക്ഷികളും ഓർക്കിഡുകളും ഇവിടെയുണ്ട്. മുളച്ചങ്ങാടത്തിലെ യാത്ര മറക്കാനാവില്ല.",
      "en": "A cluster of small islands in the Kabini river, home to rare plants, birds and orchids. The bamboo raft ride is hard to forget."
    },
    "story": {
      "ml": "ഏകദേശം 950 ഏക്കറിൽ, ആരും താമസിക്കാത്ത ഈ തുരുത്തുകൾ പ്രകൃതി തന്നെ കാത്തുസൂക്ഷിക്കുന്ന ഒരു ലോകമാണ്. അതുകൊണ്ടാണ് ഇവിടെ സന്ദർശകരുടെ എണ്ണം നിയന്ത്രിക്കുന്നത്.",
      "en": "Spread over roughly 950 acres with no one living there, these islands are a world nature keeps to itself, which is why visitor numbers are limited."
    },
    "tip": {
      "ml": "മഴക്കാലത്ത് അടച്ചിടും. പ്ലാസ്റ്റിക് കൊണ്ടുപോകരുത്.",
      "en": "Closed during the monsoon. Do not carry plastic."
    },
    "images": [
      {
        "src": "/images/explore/kuruva-island-1.jpg",
        "author": "Akhilgeorgekutty",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kuruvadweep_.jpg"
      },
      {
        "src": "/images/explore/kuruva-island-2.jpg",
        "author": "Dinesh Valke from Thane, India",
        "license": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/wiki/File:..._at_Kuruvadweep_(49105723736).jpg"
      }
    ]
  },
  {
    "slug": "edakkal-caves",
    "category": "history",
    "name": {
      "ml": "എടക്കൽ ഗുഹ",
      "en": "Edakkal Caves"
    },
    "near": {
      "ml": "അമ്പലവയൽ",
      "en": "Ambalavayal"
    },
    "tagline": {
      "ml": "ശിലായുഗ മനുഷ്യർ കല്ലിൽ കോറിയിട്ട ചിത്രങ്ങൾ",
      "en": "Pictures that Stone Age people carved into rock"
    },
    "speciality": {
      "ml": "അമ്പുകുത്തി മലയിലെ ഈ പാറവിടവിൽ ആയിരക്കണക്കിന് വർഷം പഴക്കമുള്ള ശിലാലിഖിതങ്ങൾ കാണാം. മനുഷ്യരൂപങ്ങളും മൃഗങ്ങളും ചിഹ്നങ്ങളും പാറച്ചുവരിൽ കൊത്തിവെച്ചിരിക്കുന്നു.",
      "en": "This rock shelter on Ambukuthi hill holds engravings that are thousands of years old. Human figures, animals and symbols are cut into the stone walls."
    },
    "story": {
      "ml": "ശരിക്കും ഇതൊരു ഗുഹയല്ല. ഒരു വലിയ പാറക്കല്ല് വിടവിൽ വീണ് കുടുങ്ങി മേൽക്കൂരയായതാണ്. അങ്ങനെ 'ഇടയിൽ കല്ല്', അഥവാ എടക്കൽ എന്ന പേരു വന്നു. 1890-ൽ പോലീസ് ഉദ്യോഗസ്ഥനായ ഫ്രെഡ് ഫോസെറ്റാണ് ഈ ലിഖിതങ്ങളെ പുറംലോകത്തിന് പരിചയപ്പെടുത്തിയത്.",
      "en": "It is not really a cave. A huge boulder fell into a cleft and stuck there, making a roof, which gave the place its name: 'the stone in between'. Fred Fawcett, a police officer, brought the engravings to the wider world's notice in the 1890s."
    },
    "tip": {
      "ml": "കുത്തനെയുള്ള പടികൾ കയറണം. നല്ല ഗ്രിപ്പുള്ള ചെരുപ്പ് ധരിച്ച് രാവിലെ നേരത്തേ എത്തുക.",
      "en": "The climb has steep steps. Wear shoes with good grip and arrive early."
    },
    "images": [
      {
        "src": "/images/explore/edakkal-caves-1.jpg",
        "author": "Aswini6",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Edakkalcave.jpg"
      },
      {
        "src": "/images/explore/edakkal-caves-2.jpg",
        "author": "Monument hunter",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Edakal_prehistoric_cave_site.jpg"
      }
    ]
  },
  {
    "slug": "pakshipathalam",
    "category": "trek",
    "name": {
      "ml": "പക്ഷിപാതാളം",
      "en": "Pakshipathalam"
    },
    "near": {
      "ml": "തിരുനെല്ലി",
      "en": "Thirunelli"
    },
    "tagline": {
      "ml": "ബ്രഹ്മഗിരിയിലെ പാറയിടുക്കുകളുടെ ലോകം",
      "en": "A maze of rock clefts in the Brahmagiris"
    },
    "speciality": {
      "ml": "കാട്ടിലൂടെ ഏറെ ദൂരം നടന്നെത്തുന്ന കൂറ്റൻ പാറക്കൂട്ടങ്ങളും ഗുഹകളും. പക്ഷിനിരീക്ഷകരുടെ ഇഷ്ട ഇടം.",
      "en": "Huge boulders and caves at the end of a long forest trek, and a favourite with birdwatchers."
    },
    "story": {
      "ml": "പണ്ട് ഋഷിമാർ ഈ ഗുഹകളിൽ തപസ്സിരുന്നു എന്നാണ് വിശ്വാസം. പക്ഷികളും വവ്വാലുകളും ചേക്കേറുന്ന ആഴമുള്ള വിടവുകളാണ് 'പക്ഷിപാതാളം' എന്ന പേരിന് പിന്നിൽ.",
      "en": "Sages are believed to have meditated in these caves. The deep clefts where birds and bats roost gave it the name, 'the underworld of birds'."
    },
    "tip": {
      "ml": "വനം വകുപ്പിന്റെ മുൻകൂർ അനുമതിയും ഗൈഡും നിർബന്ധം. ഒരു ദിവസം മുഴുവൻ മാറ്റിവെക്കുക.",
      "en": "Prior Forest Department permission and a guide are required. Set aside a full day."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/pakshipathalam-1.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pakshipathalam_-_views_from_the_way_to_Pakshipathalam_from_Thirunelli_(67).jpg"
      },
      {
        "src": "/images/explore/pakshipathalam-2.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pakshipathalam_-_views_from_the_way_to_Pakshipathalam_from_Thirunelli_(212).jpg"
      }
    ]
  },
  {
    "slug": "muthanga",
    "category": "wildlife",
    "name": {
      "ml": "മുത്തങ്ങ വന്യജീവി സങ്കേതം",
      "en": "Muthanga Wildlife Sanctuary"
    },
    "near": {
      "ml": "സുൽത്താൻ ബത്തേരി",
      "en": "Sultan Bathery"
    },
    "tagline": {
      "ml": "ആനകൾ സ്വൈരമായി നടക്കുന്ന കാട്",
      "en": "A forest where elephants walk free"
    },
    "speciality": {
      "ml": "നീലഗിരി ജൈവമണ്ഡലത്തിന്റെ ഭാഗമായ വയനാട് വന്യജീവി സങ്കേതത്തിലെ പ്രധാന ഭാഗം. ആന, മാൻ, കാട്ടുപോത്ത്, അനേകം പക്ഷികൾ എന്നിവയെ ജീപ്പ് സഫാരിയിൽ കാണാം.",
      "en": "A main range of the Wayanad Wildlife Sanctuary, part of the Nilgiri Biosphere Reserve. Jeep safaris may show you elephants, deer, gaur and many birds."
    },
    "story": {
      "ml": "കർണാടകയും തമിഴ്നാടും അതിരിടുന്ന ഈ കാട് ആനകളുടെ പരമ്പരാഗത സഞ്ചാരപാതയാണ്. ഇവിടെ നമ്മൾ അതിഥികൾ മാത്രം.",
      "en": "Bordering Karnataka and Tamil Nadu, this forest is on a traditional elephant route. Here we are only guests."
    },
    "tip": {
      "ml": "രാവിലെയും വൈകിട്ടുമാണ് സഫാരി. ശബ്ദമുണ്ടാക്കരുത്, വാഹനത്തിൽ നിന്ന് ഇറങ്ങരുത്.",
      "en": "Safaris run morning and afternoon. Keep quiet and stay in the vehicle."
    },
    "images": [
      {
        "src": "/images/explore/muthanga-1.jpg",
        "author": "Jaseem Hamza",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wildlife%27s_@_Wayanad_Wildlife_Sanctuary,_Muthanga_Range_-_panoramio_(3).jpg"
      },
      {
        "src": "/images/explore/muthanga-2.jpg",
        "author": "Jaseem Hamza",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Misty_Wayanad_Wildlife_Sanctuary,_Muthanga_Range_-_panoramio.jpg"
      }
    ]
  },
  {
    "slug": "tholpetty",
    "category": "wildlife",
    "name": {
      "ml": "തോൽപ്പെട്ടി വന്യജീവി സങ്കേതം",
      "en": "Tholpetty Wildlife Sanctuary"
    },
    "near": {
      "ml": "മാനന്തവാടി",
      "en": "Mananthavady"
    },
    "tagline": {
      "ml": "വയനാടിന്റെ വടക്കൻ കാട്",
      "en": "The northern forest of Wayanad"
    },
    "speciality": {
      "ml": "വയനാട് വന്യജീവി സങ്കേതത്തിന്റെ വടക്കേ ഭാഗം, കർണാടകയിലെ നാഗർഹോള കാടിനോട് ചേർന്ന്. ജീപ്പ് സഫാരിയിൽ കാട്ടുപോത്ത്, മാൻ, ആന, മയിൽ എന്നിവയെ കണ്ടേക്കാം.",
      "en": "The northern part of the Wayanad Wildlife Sanctuary, next to Karnataka's Nagarhole forest. A jeep safari may show you gaur, deer, elephants and peafowl."
    },
    "tip": {
      "ml": "സഫാരി ടിക്കറ്റ് പരിമിതമാണ്, നേരത്തേ എത്തുക. കാട്ടിൽ നിശ്ശബ്ദത പാലിക്കുക.",
      "en": "Safari places are limited, so come early. Keep quiet in the forest."
    },
    "images": [
      {
        "src": "/images/explore/tholpetty-1.jpg",
        "author": "Ramkishoremr",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tholpetty_Wildlife_Sanctuar.jpg"
      },
      {
        "src": "/images/explore/tholpetty-2.jpg",
        "author": "Jaseem Hamza",
        "license": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tholpetty_Wildlife_Sanctuary_-_panoramio_(2).jpg"
      },
      {
        "src": "/images/explore/tholpetty-3.jpg",
        "author": "Praveenp",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Indian_Peacock_in_Tholpetty_Wildlife_Sanctuary_01.JPG"
      }
    ]
  },
  {
    "slug": "heritage-museum",
    "category": "history",
    "name": {
      "ml": "വയനാട് പൈതൃക മ്യൂസിയം",
      "en": "Wayanad Heritage Museum"
    },
    "near": {
      "ml": "അമ്പലവയൽ",
      "en": "Ambalavayal"
    },
    "tagline": {
      "ml": "കല്ലിൽ കൊത്തിയ വയനാടിന്റെ ഓർമ്മകൾ",
      "en": "Wayanad's memory, carved in stone"
    },
    "speciality": {
      "ml": "പുരാതന ശില്പങ്ങളും വീരക്കല്ലുകളും ആദിവാസി ജീവിതത്തിലെ ഉപകരണങ്ങളും കൊട്ടകളും സൂക്ഷിച്ചിരിക്കുന്നു.",
      "en": "Old sculptures and hero stones, along with tools and baskets from tribal life."
    },
    "story": {
      "ml": "യുദ്ധത്തിലും നാടിനുവേണ്ടിയും ജീവൻ വെടിഞ്ഞവരുടെ ഓർമ്മയ്ക്കായി നാട്ടുകാർ നാട്ടിയവയാണ് വീരക്കല്ലുകൾ. ഓരോ കല്ലും പേരറിയാത്ത ഒരു വീരന്റെ കഥയാണ്.",
      "en": "Hero stones were raised in memory of people who died fighting for their land. Each one is the story of a hero whose name is often lost."
    },
    "tip": {
      "ml": "എടക്കൽ ഗുഹയിലേക്കുള്ള യാത്രയിൽ ഒപ്പം കാണാം.",
      "en": "Easy to combine with a visit to Edakkal Caves."
    },
    "images": [
      {
        "src": "/images/explore/heritage-museum-1.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Artifacts_of_Wayanad_Heritage_Museum,_Ambalavayal_(44).jpg"
      },
      {
        "src": "/images/explore/heritage-museum-2.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Artifacts_of_Wayanad_Heritage_Museum,_Ambalavayal_(11).jpg"
      },
      {
        "src": "/images/explore/heritage-museum-3.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Artifacts_of_Wayanad_Heritage_Museum,_Ambalavayal_(27).jpg"
      }
    ]
  },
  {
    "slug": "en-ooru",
    "category": "story",
    "name": {
      "ml": "എൻ ഊര് ആദിവാസി പൈതൃക ഗ്രാമം",
      "en": "En Ooru Tribal Heritage Village"
    },
    "near": {
      "ml": "വൈത്തിരി",
      "en": "Vythiri"
    },
    "tagline": {
      "ml": "'എന്റെ ഊര്' കാണാൻ സ്വാഗതം",
      "en": "Welcome to 'my village'"
    },
    "speciality": {
      "ml": "പൂക്കോട് കുന്നിൻചെരിവിലെ പരമ്പരാഗത കുടിലുകൾ, മുളകൊണ്ടുള്ള കരകൗശലങ്ങൾ, ഗോത്രഭക്ഷണം, കലാരൂപങ്ങൾ.",
      "en": "Traditional huts on a hillside at Pookode, with bamboo crafts, tribal food and performances."
    },
    "story": {
      "ml": "ആദിവാസി സമൂഹങ്ങളുടെ അറിവും കലയും സംരക്ഷിക്കാനും അവർക്ക് വരുമാനം നൽകാനുമായി ഒരുക്കിയതാണ് ഈ ഗ്രാമം.",
      "en": "The village was set up to keep the knowledge and art of tribal communities alive and to give them a living from it."
    },
    "tip": {
      "ml": "ലക്കിടി, പൂക്കോട് തടാകം എന്നിവയ്ക്കടുത്താണ്. ആളുകളുടെ ഫോട്ടോ എടുക്കും മുമ്പ് അനുവാദം ചോദിക്കുക.",
      "en": "Near Lakkidi and Pookode Lake. Ask before photographing people."
    },
    "images": [
      {
        "src": "/images/explore/en-ooru-1.jpg",
        "author": "Athulvis",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Huts_in_En_Ooru,_Pookode,_Wayanad.jpg"
      },
      {
        "src": "/images/explore/en-ooru-2.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:En_Ooru_Village_-_1.jpg"
      }
    ]
  },
  {
    "slug": "thirunelli-temple",
    "category": "history",
    "name": {
      "ml": "തിരുനെല്ലി ക്ഷേത്രം",
      "en": "Thirunelli Temple"
    },
    "near": {
      "ml": "മാനന്തവാടി",
      "en": "Mananthavady"
    },
    "tagline": {
      "ml": "ബ്രഹ്മഗിരിയുടെ മടിത്തട്ടിലെ പുരാതന ക്ഷേത്രം",
      "en": "An ancient temple in the lap of Brahmagiri"
    },
    "speciality": {
      "ml": "മലകളും കാടും ചുറ്റിനിൽക്കുന്ന വിഷ്ണുക്ഷേത്രം. കരിങ്കൽ തൂണുകളും 'ദക്ഷിണ കാശി' എന്ന ഖ്യാതിയും പ്രത്യേകതകളാണ്. പാപനാശിനിയിലെ ബലിതർപ്പണം പ്രസിദ്ധം.",
      "en": "A Vishnu temple surrounded by hills and forest, known for its granite pillars and called the 'Kashi of the South'. People come to perform ancestral rites at the Papanasini stream."
    },
    "story": {
      "ml": "ലോകം ചുറ്റിവന്ന ബ്രഹ്മാവ് ഇവിടെ ഒരു നെല്ലിമരത്തിൽ വിഷ്ണുരൂപം കണ്ട് പ്രതിഷ്ഠ നടത്തി എന്നാണ് ഐതിഹ്യം. അങ്ങനെ 'തിരുനെല്ലി' എന്ന പേരുണ്ടായി.",
      "en": "Legend says Brahma, travelling the world, saw a form of Vishnu on a gooseberry (nelli) tree here and installed the deity. The name Thirunelli comes from that tree."
    },
    "tip": {
      "ml": "ആരാധനാലയമാണ്, മാന്യമായ വസ്ത്രം ധരിക്കുക. വഴി കാട്ടിലൂടെയായതിനാൽ ഇരുട്ടും മുമ്പ് മടങ്ങുക.",
      "en": "This is a place of worship, so dress modestly. The road runs through forest; head back before dark."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/thirunelli-temple-1.jpg",
        "author": "RajeshUnuppally",
        "license": "CC0",
        "source": "https://commons.wikimedia.org/wiki/File:Thirunelli_Temple.JPG"
      },
      {
        "src": "/images/explore/thirunelli-temple-2.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Thirunelli_Temple_and_around_(15).jpg"
      }
    ]
  },
  {
    "slug": "pazhassi-tomb",
    "category": "story",
    "name": {
      "ml": "പഴശ്ശി കുടീരം",
      "en": "Pazhassi Raja Tomb & Memorial"
    },
    "near": {
      "ml": "മാനന്തവാടി",
      "en": "Mananthavady"
    },
    "tagline": {
      "ml": "കേരള സിംഹത്തിന്റെ അന്ത്യവിശ്രമസ്ഥലം",
      "en": "Where the Lion of Kerala rests"
    },
    "speciality": {
      "ml": "വീര കേരളവർമ്മ പഴശ്ശിരാജയുടെ സ്മാരകവും ചരിത്ര മ്യൂസിയവും. മാനന്തവാടി പട്ടണത്തിലെ കുന്നിൻമുകളിലാണ്.",
      "en": "The memorial and history museum of Kerala Varma Pazhassi Raja, on a small hill in Mananthavady town."
    },
    "story": {
      "ml": "ബ്രിട്ടീഷ് ആധിപത്യത്തിനെതിരെ വയനാടൻ കാടുകളിൽ നിന്ന് കുറിച്യ പടയാളികളോടൊപ്പം പഴശ്ശിരാജ ഒളിയുദ്ധം നയിച്ചു. 1805 നവംബർ 30-ന് അദ്ദേഹം വീരമൃത്യു വരിച്ചു.",
      "en": "Pazhassi Raja led a guerrilla war against British rule from the forests of Wayanad, alongside Kurichya fighters. He fell on 30 November 1805."
    },
    "tip": {
      "ml": "ചരിത്രം ഇഷ്ടമുള്ളവർ മ്യൂസിയം കാണാൻ സമയം മാറ്റിവെക്കുക.",
      "en": "If you like history, leave time for the museum."
    },
    "images": [
      {
        "src": "/images/explore/pazhassi-tomb-1.jpg",
        "author": "Prof tpms",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Pazhashi_Memorial_Mananthavady.jpg"
      }
    ]
  },
  {
    "slug": "chain-tree",
    "category": "story",
    "name": {
      "ml": "ചങ്ങലമരം",
      "en": "The Chain Tree"
    },
    "near": {
      "ml": "ലക്കിടി",
      "en": "Lakkidi"
    },
    "tagline": {
      "ml": "ചുരത്തിന്റെ വഴികാട്ടിയുടെ കണ്ണീർക്കഥ",
      "en": "The sad tale of the man who showed the way"
    },
    "speciality": {
      "ml": "ലക്കിടിയിൽ റോഡരികിൽ ചങ്ങല ചുറ്റിയ ഒരു ആൽമരം. അരികിൽ കരിന്തണ്ടന്റെ പ്രതിമയും. വയനാടിന്റെ ചരിത്രവും വിശ്വാസവും ഒന്നിക്കുന്ന ഇടം.",
      "en": "A fig tree wrapped in a chain by the road at Lakkidi, with a statue of Karinthandan beside it. History and belief meet here."
    },
    "story": {
      "ml": "ആദിവാസി മൂപ്പനായ കരിന്തണ്ടനാണ് താമരശ്ശേരി ചുരത്തിലൂടെയുള്ള വഴി ബ്രിട്ടീഷുകാർക്ക് കാണിച്ചുകൊടുത്തത്. ആ നേട്ടം സ്വന്തമാക്കാൻ അവർ അദ്ദേഹത്തെ ചതിച്ചു കൊന്നുവെന്നും, അലഞ്ഞ ആത്മാവിനെ ഒരു പൂജാരി ഈ മരത്തിൽ തളച്ചുവെന്നുമാണ് കഥ.",
      "en": "Karinthandan, a tribal chief, showed the British the route up the Thamarassery pass. The story goes that they killed him to claim the discovery, and that a priest later bound his restless spirit to this tree."
    },
    "tip": {
      "ml": "ദേശീയപാതയ്ക്കരികിലാണ്. വാഹനം സുരക്ഷിതമായി ഒതുക്കി മാത്രം ഇറങ്ങുക.",
      "en": "It sits beside the highway. Park safely before getting out."
    },
    "legend": true,
    "images": [
      {
        "src": "/images/explore/chain-tree-1.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Karinthandan_statue_and_chain_tree_at_Lakkidi_-_vinnila2k24_(3).jpg"
      },
      {
        "src": "/images/explore/chain-tree-2.jpg",
        "author": "Vinayaraj",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Karinthandan_statue_and_chain_tree_at_Lakkidi_-_vinnila2k24_(7).jpg"
      }
    ]
  },
  {
    "slug": "priyadarshini-tea",
    "category": "view",
    "name": {
      "ml": "പ്രിയദർശിനി ടീ എൻവയോൺസ്",
      "en": "Priyadarshini Tea Environs"
    },
    "near": {
      "ml": "മാനന്തവാടി",
      "en": "Mananthavady"
    },
    "tagline": {
      "ml": "തേയിലത്തോട്ടങ്ങൾക്കിടയിലെ ഒരു ദിവസം",
      "en": "A day among the tea gardens"
    },
    "speciality": {
      "ml": "പച്ചപ്പുതച്ച തേയിലത്തോട്ടങ്ങൾ, ഫാക്ടറി സന്ദർശനം, ചായ രുചിക്കൽ, ചെറു ട്രെക്കിങ്.",
      "en": "Rolling tea gardens, a factory visit, tea tasting and short treks."
    },
    "story": {
      "ml": "ആദിവാസി കുടുംബങ്ങളുടെ പുനരധിവാസത്തിനായി രൂപംകൊണ്ട തോട്ടമാണിത്. ഓരോ കപ്പ് ചായയ്ക്കു പിന്നിലും അവരുടെ അധ്വാനമുണ്ട്.",
      "en": "The estate was formed to rehabilitate tribal families, and their work is behind every cup."
    },
    "tip": {
      "ml": "ഫാക്ടറി സന്ദർശന സമയം മുൻകൂട്ടി അന്വേഷിക്കുക.",
      "en": "Ask about factory visit times in advance."
    },
    "images": []
  },
  {
    "slug": "jain-temple",
    "category": "history",
    "name": {
      "ml": "ജൈന ക്ഷേത്രം, സുൽത്താൻ ബത്തേരി",
      "en": "Jain Temple, Sultan Bathery"
    },
    "near": {
      "ml": "സുൽത്താൻ ബത്തേരി",
      "en": "Sultan Bathery"
    },
    "tagline": {
      "ml": "ഒരു പട്ടണത്തിന് പേരു നൽകിയ കൽക്ഷേത്രം",
      "en": "The stone temple that gave a town its name"
    },
    "speciality": {
      "ml": "13-ാം നൂറ്റാണ്ടിൽ വിജയനഗര ശൈലിയിൽ പണിത ജൈന ക്ഷേത്രം. കൊത്തുപണികളുള്ള കൽത്തൂണുകൾ ഇന്നും തലയുയർത്തി നിൽക്കുന്നു. പുരാവസ്തു വകുപ്പാണ് സംരക്ഷിക്കുന്നത്.",
      "en": "A 13th-century Jain temple in the Vijayanagara style, its carved stone pillars still standing. It is protected by the Archaeological Survey of India."
    },
    "story": {
      "ml": "ടിപ്പു സുൽത്താൻ ഈ ക്ഷേത്രം തന്റെ ആയുധപ്പുരയായി (ബാറ്ററി) ഉപയോഗിച്ചു. അങ്ങനെ ഗണപതിവട്ടം എന്നറിയപ്പെട്ടിരുന്ന നാട് 'സുൽത്താൻസ് ബാറ്ററി' ആയി, പിന്നെ സുൽത്താൻ ബത്തേരിയായി.",
      "en": "Tipu Sultan used the temple as a battery for his arms. The town, until then called Ganapathivattam, became 'Sultan's Battery', and so Sultan Bathery."
    },
    "tip": {
      "ml": "പട്ടണത്തിനുള്ളിൽ തന്നെ, എളുപ്പത്തിൽ എത്താം. എടക്കൽ ഗുഹയോടൊപ്പം ഒരു ദിവസം കാണാം.",
      "en": "Right in town and easy to reach. Pairs well with Edakkal Caves on the same day."
    },
    "images": [
      {
        "src": "/images/explore/jain-temple-1.jpg",
        "author": "Joseph Lazer",
        "license": "CC BY-SA 2.5 in",
        "source": "https://commons.wikimedia.org/wiki/File:Jain_temple,_Wayanad_IMG_3494_by_Joseph_Lazer.jpg"
      },
      {
        "src": "/images/explore/jain-temple-2.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sultan_Bathery_-_Jain_Temple_Front.jpg"
      },
      {
        "src": "/images/explore/jain-temple-3.jpg",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sultan_Bathery_-_Jain_Temple_-_Mandapa_-_1.jpg"
      }
    ]
  }
];
