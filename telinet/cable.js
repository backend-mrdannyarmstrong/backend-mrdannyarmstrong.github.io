function getchannels() {
    let channels = [
        "index4.html",
        "index4.html",
        "index2.html#https://www.wwlp.com/watch-live/",
        "index2.html#https://www.newsnationnow.com/news-nation-live/",
        "index2.html#https://i1.weatherstar.dev/",
        "index2.html#https://pluto.tv/us/watch/live-tv/category/movies-us/#18450",
        "index3.html#cn&as",
        "index2.html#https://tvnow247.top/watch/comedy-central/",
        "index3.html#https://media-tyo.hls.nhkworld.jp/hls/w/live/master.m3u8",
        "index2.html#https://pluto.tv/us/watch/live-tv/#31215",
        "index2.html#https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1",
        "index2.html#https://www.stvr.sk/embed/live/2?embed_page_category=televizia%3Blive-2%3B&ima_enabled=1",
        "index3.html#https://live.cdn.joj.sk/live/andromeda/joj-1080.m3u8",
        "index3.html#https://live.cdn.joj.sk/live/andromeda/plus-1080.m3u8",
        "index3.html#https://live.cdn.joj.sk/live/andromeda/joj_sport2-1080.m3u8",
        "index3.html#https://live.cdn.joj.sk/live/andromeda/jojko-1080.m3u8",
        "index2.html#https://media.cms.markiza.sk/embed/markiza-live?autoplay=any",
        "index2.html#https://media.cms.markiza.sk/embed/doma-live?autoplay=any",
        "index2.html#https://media.cms.markiza.sk/embed/dajto-live?autoplay=any",
        "index2.html#https://www.ta3.com/live",
        "index.html"
    ];
    const now = new Date();
    const hours = (now.getUTCHours() - 5 + 24) % 24;
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8";
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8";
    if (hours >= 17) {
        channels[6] = as;
    }
    if (hours < 6) {
        channels[6] = as;
    }
    if (hours >= 6 && hours < 17) {
        channels[6] = cn;
    }
    return channels;
}

function getwebchannels() {
    let channels = [
        "index4.html",
        "index4.html",
        "https://www.wwlp.com/watch-live/",
        "https://www.newsnationnow.com/news-nation-live/",
        "https://i1.weatherstar.dev/",
        "https://pluto.tv/us/watch/live-tv/category/movies-us/#18450",
        "index2.html#cn&as",
        "https://tvnow247.top/watch/comedy-central/",
        "index2.html#https://media-tyo.hls.nhkworld.jp/hls/w/live/master.m3u8",
        "https://pluto.tv/us/watch/live-tv/#31215",
        "https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1",
        "https://www.stvr.sk/embed/live/2?embed_page_category=televizia%3Blive-2%3B&ima_enabled=1",
        "https://media.joj.sk/embed/3Yz1gBQeKTs?autoplay=1",
        "https://media.joj.sk/embed/DKZwKhUlV3i?autoplay=1",
        "index2.html#https://live.cdn.joj.sk/live/andromeda/joj_sport2-1080.m3u8",
        "index2.html#https://live.cdn.joj.sk/live/andromeda/jojko-1080.m3u8",
        "https://media.cms.markiza.sk/embed/markiza-live?autoplay=any",
        "https://media.cms.markiza.sk/embed/doma-live?autoplay=any",
        "https://media.cms.markiza.sk/embed/dajto-live?autoplay=any",
        "https://www.ta3.com/live",
        "index.html"
    ];
    const now = new Date();
    const hours = (now.getUTCHours() - 5 + 24) % 24;
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8";
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8";
    if (hours >= 17) {
        channels[6] = as;
    }
    if (hours < 6) {
        channels[6] = as;
    }
    if (hours >= 6 && hours < 17) {
        channels[6] = cn;
    }
    return channels;
}

function getchinfo() {
    let chinfodb = [
        ["CHN", "No Information available"],
        ["CHN", "No Information available"],
        ["WWLP", "Local News"],
        ["NEWSNAT", "News Nation Live"],
        ["TWC", "Local on the 8"],
        ["00REPLAY", "Movie"],
        ["TOON", "Cartoons"],
        ["COMEDY", "TV Show"],
        ["NHKWORLD", "Japanese content"],
        ["VEVO2k", "Music Video"],
        ["JEDNOTKA", "Všeobecný obsah"],
        ["DVOJKA", "Všeobecný a vzdelávací obsah"],
        ["JOJ", "Televízne programy a filmy"],
        ["JOJPLUS", "Americké televízne relácie"],
        ["JOJŠPRT2", "Šport 24 hodín denne, 7 dní v týždni"],
        ["JOJKO", "Kreslené filmy"],
        ["MARKIZA", "Rodinný obsah"],
        ["DOMA", "Televízne relácie pre ženy"],
        ["DAJTO", "Televízne relácie pre mužov"],
        ["TA3", "Správy 24 hodín denne, 7 dní v týždni"],
        ["CHN", "No Information available"]
    ];

    return chinfodb;
}

let cachedSchedule = null;

function getschedule() {
    if (cachedSchedule) {
        return cachedSchedule;
    }

    const schedule = [

        Array(48).fill("No Information available"),

        Array(48).fill("No Information available"),

        [
            "Weather Blast", "Weather Blast", "Weather Blast", "Weather Blast", "Weather Blast", "Weather Blast",
            "Weather Blast", "Weather Blast", "Weather Blast", "22News at 4:30AM", "22News at 5:00AM", "22News at 5:30AM",
            "22News at 6:00AM", "22News at 6:00AM", "22News at 6:00AM", "22News at 6:00AM", "22News at 6:00AM", "22News at 6:00AM",
            "Sports Corner - Patriots leaderboard", "Echoes of Us with Darren James, co-owner of Sip'd", "Across America | December 4, 2026", "Off The Desk 12/4/26", "Mass Appeal", "22News InFocus",
            "22News at 12:00PM", "22News at 12:00PM", "22News at 12:00PM", "22News at 12:00PM", "NewsNation Now", "NewsNation Now",
            "Off The Desk 12/4/26", "Simply Cinema: Double feature review", "InFocus featuring geologist Richard Little", "InFocus featuring geologist Richard Little", "22News at 5:00PM", "22News at 5:00PM",
            "22News at 5:00PM", "22News at 5:00PM", "22News at 5:00PM", "22News at 5:00PM", "CUOMO", "CUOMO",
            "InFocus featuring geologist Richard Little", "InFocus featuring geologist Richard Little", "22News at 10:00PM", "22News at 10:00PM", "22News at 11:00PM", "22News at 11:00PM"
        ],

        [
            "https://epg.pw/api/epg.xml?channel_id=465039"
        ],

        [
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8",
            "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8", "Local on the 8"
        ],

        [
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie",
            "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie", "2000s Movie"
        ],

        [
        "https://epg.pw/api/epg.xml?channel_id=465267"
        ],

        [
            "https://epg.pw/api/epg.xml?channel_id=464922"
        ],

        [
            "NHK NEWSLINE", "Science View", "NHK NEWSLINE", "Journeys in Japan", "NHK NEWSLINE", "Design Talks Plus",
            "NHK NEWSLINE", "Begin Japanology", "NHK NEWSLINE", "Trails to Oishii Tokyo", "NHK NEWSLINE", "Core Kyoto",
            "NHK NEWSLINE", "Dining with the Chef", "NHK NEWSLINE", "Cool Japan", "NHK NEWSLINE", "Cycle Around Japan",
            "NHK NEWSLINE", "Japanology Plus", "NHK NEWSLINE", "Document 72 Hours", "NHK NEWSLINE", "BIZ STREAM",
            "NHK NEWSLINE", "Tokyo Eye 2020", "NHK NEWSLINE", "At Home with Venetia in Kyoto", "NHK NEWSLINE", "Medical Frontiers",
            "NHK NEWSLINE", "J-Arena", "NHK NEWSLINE", "Lunch ON!", "NHK NEWSLINE", "kabuki kool",
            "NHK NEWSLINE", "Asia Insight", "NHK NEWSLINE", "NHK Documentary", "NHK Documentary", "Direct Talk",
            "NHK NEWSLINE", "J-MELO", "NHK NEWSLINE", "Where We Call Home", "NHK NEWSLINE", "imagine-nation"
        ],


        [
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos",
            "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos", "Music Videos"
        ],

        // Index 10: Jednotka (STVR 1)
        [
            "Nočné správy", "Tajomstvo mojej kuchyne", "Kriminálka Staré Mesto", "Kriminálka Staré Mesto", "Správy STVR", "Správy STVR",
            "Góly - body - sekundy", "Počasie", "Ranné správy", "Ranné správy", "Ranné správy", "Ranné správy",
            "Ranné správy", "Ranné správy", "Dámsky klub", "Dámsky klub", "Dámsky klub", "Dámsky klub",
            "Svet v obrazoch", "Duel", "Správy o 12:00", "Správy o 12:00", "Počasie", "Dámsky klub",
            "Dámsky klub", "Dámsky klub", "Dámsky klub", "Dámsky klub", "Správy o 16:00", "Správy o 16:00",
            "Všade dobre, doma naj", "Duel", "Duel", "5 proti 5", "5 proti 5", "Večerníček",
            "Správy STVR", "Správy STVR", "Góly - body - sekundy", "Počasie", "Záhady tela", "Záhady tela",
            "Milujem Slovensko", "Milujem Slovensko", "Správy a komentáre", "Góly - body - sekundy", "Kriminálka Staré Mesto", "Kriminálka Staré Mesto"
        ],

        // Index 11: Dvojka (STVR 2)
        [
            "Nočný koncert", "Nočný koncert", "Dokumentárny klub", "Dokumentárny klub", "Správy v slovenskom posunkovom jazyku", "Hírek",
            "Národnostný magazín", "Farmárska revue", "Ranný blok pre deti", "Ranný blok pre deti", "Trpaslíci", "Fidlibum",
            "Generácia", "Orientácie", "Dokument", "Dokument", "Cestou necestou", "Cestou necestou",
            "Televíkend", "Kapura", "Regionálny denník", "Regionálny denník", "Encyklopédia slovenských obcí", "Dokument",
            "Dokument", "Príroda v obraze", "Príroda v obraze", "Veda a technika", "VAT", "Správy - Hírek",
            "Národnostné správy", "Regina", "Regina", "Večerníček", "Kniha dňa", "Správy v posunkovom jazyku",
            "Dokumentárny cyklus", "Dokumentárny cyklus", "Fenomén 21", "Kultúra.sk", "Večer na tému", "Večer na tému",
            "Večer na tému", "Večer na tému", "Správy STVR", "Správy STVR", "Kinorama", "Nočný archív"
        ],

        // Index 12: JOJ
        [
            "Krimi (repríza)", "Noviny TV JOJ (repríza)", "Súdna sieň", "Súdna sieň", "Kosti", "Kosti",
            "Ranné noviny", "Ranné noviny", "Ranné noviny", "Ranné noviny", "Ranné noviny", "Ranné noviny",
            "Bez servítky", "Bez servítky", "Súdna sieň", "Súdna sieň", "Nákupné maniačky", "Nákupné maniačky",
            "Noviny o 12:00", "Noviny o 12:00", "Top Star", "Kosti", "Kosti", "Súdna sieň",
            "Súdna sieň", "Nákupné maniačky", "Nákupné maniačky", "Noviny o 17:00", "Noviny o 17:00", "Bez servítky",
            "Bez servítky", "Krimi", "Noviny TV JOJ", "Noviny TV JOJ", "Šport", "Najlepšie počasie",
            "Nemocnica", "Nemocnica", "Inkognito", "Inkognito", "Večerný film", "Večerný film",
            "Večerný film", "Večerný film", "Krimi", "Noviny TV JOJ", "Nočný seriál", "Nočný seriál"
        ],

        // Index 13: JOJ Plus
        [
            "CSI: Kriminálka Las Vegas", "CSI: Kriminálka Las Vegas", "Profesionáli", "Profesionáli", "Mafstory", "Mafstory",
            "Súdna sieň", "Súdna sieň", "Ako som spoznal vašu mamu", "Ako som spoznal vašu mamu", "Simpsonovci", "Simpsonovci",
            "Teória veľkého tresku", "Teória veľkého tresku", "Kobra 11", "Kobra 11", "Walker, texaský ranger", "Walker, texaský ranger",
            "Profesionáli", "Profesionáli", "Naši", "Naši", "Simpsonovci", "Simpsonovci",
            "Teória veľkého tresku", "Teória veľkého tresku", "Kobra 11", "Kobra 11", "Walker, texaský ranger", "Walker, texaský ranger",
            "Profesionáli", "Profesionáli", "Naši", "Naši", "Simpsonovci", "Simpsonovci",
            "Večerný film", "Večerný film", "Večerný film", "Večerný film", "CSI: Kriminálka Miami", "CSI: Kriminálka Miami",
            "CSI: Kriminálka New York", "CSI: Kriminálka New York", "Akčný film", "Akčný film", "Akčný film", "Akčný film"
        ],

        // Index 14: JOJ Šport 2
        [
            "Športové správy", "Hokej: Tipos Extraliga (záznam)", "Hokej: Tipos Extraliga (záznam)", "Hokej: Tipos Extraliga (záznam)", "Futbal: Niké liga (záznam)", "Futbal: Niké liga (záznam)",
            "Futbal: Niké liga (záznam)", "Magazín NHL", "Ranný športový blok", "Ranný športový blok", "Alpské lyžovanie", "Alpské lyžovanie",
            "Tenis: ATP Tour", "Tenis: ATP Tour", "Tenis: ATP Tour", "Tenis: ATP Tour", "Športové momenty", "Magazín Ligy majstrov",
            "Hokejový magazín", "Basketbal: SBL", "Basketbal: SBL", "Basketbal: SBL", "Volejbal: Extraliga", "Volejbal: Extraliga",
            "Športový magazín", "Futbal: Pohár", "Futbal: Pohár", "Futbal: Pohár", "Štúdio Šport", "Hokej: Tipos Extraliga (Naživo)",
            "Hokej: Tipos Extraliga (Naživo)", "Hokej: Tipos Extraliga (Naživo)", "Hokej: Tipos Extraliga (Naživo)", "Hokej: Tipos Extraliga (Naživo)", "Štúdio Šport", "Športové správy",
            "Futbal: Európska liga (Naživo)", "Futbal: Európska liga (Naživo)", "Futbal: Európska liga (Naživo)", "Futbal: Európska liga (Naživo)", "Štúdio Šport", "MMA / Bojové športy",
            "MMA / Bojové športy", "MMA / Bojové športy", "Športové správy", "Nočný športový záznam", "Nočný športový záznam", "Nočný športový záznam"
        ],

        // Index 15: JOJKO
        [
            "Rozprávky na dobrú noc", "Rozprávky na dobrú noc", "Macko Uško", "Včielka Maja", "Pat a Mat", "Bolek a Lolek",
            "Labková patrola", "Labková patrola", "Prasiatko Peppa", "Prasiatko Peppa", "Požiarnik Sam", "Požiarnik Sam",
            "Máša a medveď", "Máša a medveď", "Šmolkovia", "Šmolkovia", "Bob staviteľ", "Bob staviteľ",
            "Labková patrola", "Labková patrola", "Prasiatko Peppa", "Prasiatko Peppa", "Krtko", "Krtko",
            "Tom a Jerry", "Tom a Jerry", "Scooby-Doo", "Scooby-Doo", "Máša a medveď", "Máša a medveď",
            "Šmolkovia", "Šmolkovia", "Labková patrola", "Labková patrola", "Spievankovo", "Fíha tralala",
            "Večerná rozprávka", "Večerná rozprávka", "Prasiatko Peppa", "Prasiatko Peppa", "Požiarnik Sam", "Požiarnik Sam",
            "Macko Uško", "Krtko", "Pat a Mat", "Rozprávky na dobrú noc", "Rozprávky na dobrú noc", "Rozprávky na dobrú noc"
        ],

        // Index 16: Markíza
        [
            "Televízne noviny (repríza)", "Zámena manželiek", "Zámena manželiek", "Kobra 11", "Kobra 11", "Rodinné prípady",
            "Teleráno", "Teleráno", "Teleráno", "Teleráno", "Teleráno", "Teleráno",
            "Zámena manželiek", "Zámena manželiek", "Rodinné prípady", "Rodinné prípady", "Dva a pol chlapa", "Dva a pol chlapa",
            "Televízne noviny 12", "Televízne noviny 12", "Susedia", "Susedia", "Kobra 11", "Kobra 11",
            "Rodinné prípady", "Rodinné prípady", "Prvé Televízne noviny", "Reflex", "Mama na prenájom", "Mama na prenájom",
            "Televízne noviny", "Televízne noviny", "Športové noviny", "Počasie", "Dunaj, k vašim službám", "Dunaj, k vašim službám",
            "Farma", "Farma", "Večerný film", "Večerný film", "Večerný film", "Večerný film",
            "Nočné Televízne noviny", "Zámena manželiek", "Zámena manželiek", "Kobra 11", "Kobra 11", "Nočný program"
        ],

        // Index 17: Doma
        [
            "Romantický film", "Romantický film", "Susedia", "Susedia", "Chlapi neplačú", "Chlapi neplačú",
            "Búrlivé víno", "Búrlivé víno", "Larina voľba", "Larina voľba", "Divoký anjel", "Divoký anjel",
            "Krok za krokom", "Krok za krokom", "Priatelia", "Priatelia", "Zámena manželiek", "Zámena manželiek",
            "Chlapi neplačú", "Chlapi neplačú", "Búrlivé víno", "Búrlivé víno", "Larina voľba", "Larina voľba",
            "Divoký anjel", "Divoký anjel", "Krok za krokom", "Krok za krokom", "Priatelia", "Priatelia",
            "Turecký romantický seriál", "Turecký romantický seriál", "Turecký romantický seriál", "Turecký romantický seriál", "Romantický večer", "Romantický večer",
            "Romantický večer", "Romantický večer", "Varte s nami", "Smotánka", "Krok za krokom", "Krok za krokom",
            "Priatelia", "Priatelia", "Nočný seriál", "Nočný seriál", "Nočný seriál", "Nočný seriál"
        ],

        // Index 18: Dajto
        [
            "Akčný film", "Akčný film", "Mentalista", "Mentalista", "Kobra 11", "Kobra 11",
            "Dva a pol chlapa", "Dva a pol chlapa", "Teória veľkého tresku", "Teória veľkého tresku", "M*A*S*H", "M*A*S*H",
            "Mentalista", "Mentalista", "Kobra 11", "Kobra 11", "Walker, texaský ranger", "Walker, texaský ranger",
            "Dva a pol chlapa", "Dva a pol chlapa", "Teória veľkého tresku", "Teória veľkého tresku", "Susedia", "Susedia",
            "Horná Dolná", "Horná Dolná", "M*A*S*H", "M*A*S*H", "Dva a pol chlapa", "Dva a pol chlapa",
            "Teória veľkého tresku", "Teória veľkého tresku", "Susedia", "Susedia", "Večerný akčný film", "Večerný akčný film",
            "Večerný akčný film", "Večerný akčný film", "Šport / Futbal", "Šport / Futbal", "Nočný akčný film", "Nočný akčný film",
            "Nočný akčný film", "Nočný akčný film", "Mentalista", "Mentalista", "Kobra 11", "Kobra 11"
        ],

        // Index 19: Ta3
        [
            "Nočné správy", "Téma dňa (repríza)", "Žurnál (repríza)", "Žurnál (repríza)", "Svet dnes", "Ekonomika",
            "Ranné správy", "Ranné správy", "Ranné správy", "Ranné správy", "Štúdio ta3", "Štúdio ta3",
            "Správy", "Štúdio ta3", "Správy", "Tlačová beseda", "Správy o 12:00", "Správy o 12:00",
            "Štúdio ta3", "Správy", "Ekonomika", "Svet dnes", "Správy", "Štúdio ta3",
            "Správy", "Regióny", "Správy o 16:00", "Štúdio ta3", "Správy", "Téma dňa",
            "Téma dňa", "Hlavné správy", "Hlavné správy", "Šport", "Počasie", "Téma dňa",
            "Téma dňa", "Žurnál", "Žurnál", "Svet dnes", "Ekonomika", "Nočné správy",
            "Téma dňa (repríza)", "Téma dňa (repríza)", "Žurnál (repríza)", "Žurnál (repríza)", "Svet dnes", "Ekonomika"
        ],

        Array(48).fill("No Information available")
    ];

    const now = new Date();
    const todayStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
    const halfHourMs = 30 * 60 * 1000;

    const parseXmlDate = (s) => {
        const m = s.match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\s*([+-]\d{4})?$/);
        if (!m) return null;
        const tz = m[7] ? `${m[7].slice(0, 3)}:${m[7].slice(3)}` : "Z";
        return new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${tz}`).getTime();
    };

    for (let ch = 0; ch < schedule.length; ch++) {
        if (Array.isArray(schedule[ch]) && schedule[ch].length === 1 && typeof schedule[ch][0] === "string" && schedule[ch][0].startsWith("http")) {
            const filledSlots = Array(48).fill("No Information available");
            try {
                const urlObj = new URL(schedule[ch][0]);
                if (urlObj.searchParams.has("date")) {
                    urlObj.searchParams.set("date", todayStr);
                }

                const xhr = new XMLHttpRequest();
                xhr.open("GET", urlObj.toString(), false);
                xhr.send(null);

                if (xhr.status === 200 && xhr.responseText) {
                    const xmlDoc = new DOMParser().parseFromString(xhr.responseText, "text/xml");
                    const programmes = xmlDoc.querySelectorAll("programme");

                    programmes.forEach((prog) => {
                        const startAttr = (prog.getAttribute("start") || "").trim();
                        const stopAttr = (prog.getAttribute("stop") || "").trim();
                        const titleEl = prog.querySelector("title");
                        if (!startAttr || !stopAttr || !titleEl) return;

                        const startMs = parseXmlDate(startAttr);
                        const stopMs = parseXmlDate(stopAttr);
                        const title = titleEl.textContent.trim();

                        if (startMs && stopMs && title) {
                            for (let slot = 0; slot < 48; slot++) {
                                const slotMid = todayStart + slot * halfHourMs + (halfHourMs / 2);
                                if (slotMid >= startMs && slotMid < stopMs) {
                                    filledSlots[slot] = title;
                                }
                            }
                        }
                    });
                }
            } catch (e) {
                console.error(`Error loading XMLTV schedule for channel ${ch}:`, e);
            }
            schedule[ch] = filledSlots;
        }
    }

    cachedSchedule = schedule;
    return schedule;
}
