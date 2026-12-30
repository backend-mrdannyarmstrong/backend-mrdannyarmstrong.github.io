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
        "index2.html#https://backend-mrdannyarmstrong.github.io/telinet/channels/ch8.html",
        "index2.html#https://vod.tvp.pl/live,1/tvp-1,399697",
        "index2.html#https://vod.tvp.pl/live,1/tvp-2,399698",
        "index2.html#https://www.tvp.info/ogladaj-na-zywo",
        "index2.html#https://vod.tvp.pl/live,1/tvp-sport,399702", 
        "index2.html#https://player.pl/live/tvn-hd,1908473",
        "index2.html#https://player.pl/live/polsat,11046756",
        "index2.html#https://tvivu.com/watch/polsat-news",
        "index2.html#https://player.pl/live/tv-4,11046757",
        "index2.html#https://player.pl/live/tv-puls,9353728",
        "index3.html#https://stream.4fun.tv:8888/hls/4f.m3u8",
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
        "https://backend-mrdannyarmstrong.github.io/telinet/channels/ch8.html",
        "https://vod.tvp.pl/live,1/tvp-1,399697",
        "https://vod.tvp.pl/live,1/tvp-2,399698",
        "https://www.tvp.info/ogladaj-na-zywo",
        "https://vod.tvp.pl/live,1/tvp-sport,399702", 
        "https://player.pl/live/tvn-hd,1908473",
        "https://player.pl/live/polsat,11046756",
        "https://tvivu.com/watch/polsat-news",
        "https://player.pl/live/tv-4,11046757",
        "https://player.pl/live/tv-puls,9353728",
        "index2.html#https://stream.4fun.tv:8888/hls/4f.m3u8",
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
        ["MUSIC", "Music Video"],
        ["TVP1", "Treść ogólna"],
        ["TVP2", "Programy rozrywkowe"],
        ["TVP Info", "Wiadomości 24/7"],
        ["TVP Sports", "Treści sportowe"],
        ["TVN", "Seriale i filmy"],
        ["Polsat", "Seriale, programy rozrywkowe, i filmy"],
        ["Polsat News", "Wiadomości 24/7"],
        ["TV4", "Seriale i filmy"],
        ["TV Puls", "programy rozrywkowe i filmy"],
        ["4FUN", "Teledyski"],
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
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music",
            "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music", "Frutiger Aero Music"
        ],

                // Index 10: TVP1
        [
            "Film fabularny", "Film fabularny", "Notacje", "Zagadkowa Jedynka", "Zagadkowa Jedynka", "Klan (powt.)",
            "Transmisja Mszy Świętej", "Agrobiznes", "Agropogoda", "Przysięga", "Wiadomości", "Pogoda",
            "Jaka to melodia?", "Rok w ogrodzie", "Korona królów. Jagiellonowie", "Leśniczówka", "Sprawa dla reportera", "Sprawa dla reportera",
            "Wiadomości", "Agrobiznes", "Alarm!", "Klan", "Jaka to melodia?", "Jaka to melodia?",
            "Teleexpress", "Pogoda", "Jeden z dziesięciu", "Klan", "Leśniczówka", "Korona królów. Jagiellonowie",
            "Alarm!", "Wiadomości", "Sport", "Pogoda", "Ojciec Mateusz", "Ojciec Mateusz",
            "Komisarz Alex", "Komisarz Alex", "Teatr Telewizji", "Teatr Telewizji", "Film fabularny", "Film fabularny",
            "Film fabularny", "Film fabularny", "Wiadomości (powt.)", "Sport (powt.)", "Film dokumentalny", "Film dokumentalny"
        ],

        // Index 11: TVP2
        [
            "Film fabularny", "Film fabularny", "M jak miłość (powt.)", "Barwy szczęścia (powt.)", "Na dobre i na złe (powt.)", "Na dobre i na złe (powt.)",
            "Pytanie na śniadanie", "Pytanie na śniadanie", "Pytanie na śniadanie", "Pytanie na śniadanie", "Pytanie na śniadanie", "Pytanie na śniadanie",
            "Pytanie na śniadanie", "Familiada", "Koło fortuny", "Barwy szczęścia", "M jak miłość", "M jak miłość",
            "Na sygnale", "Na sygnale", "Panorama", "Pogoda", "Va Banque", "Koło fortuny",
            "Familiada", "Familiada", "Panorama", "Sport Telegram", "Pogoda", "Barwy szczęścia",
            "Barwy szczęścia", "M jak miłość", "M jak miłość", "Na dobre i na złe", "Na dobre i na złe", "Kulisy serialu",
            "The Voice of Poland", "The Voice of Poland", "The Voice of Poland", "The Voice of Poland", "Kabaret. Super Show Dwójki", "Kabaret. Super Show Dwójki",
            "Film fabularny", "Film fabularny", "Film fabularny", "Film fabularny", "Art Noc", "Art Noc"
        ],

        // Index 12: TVP Info
        [
            "Serwis Info", "Info Raport", "Serwis Info", "Minęła 20 (powt.)", "Minęła 20 (powt.)", "Serwis Info",
            "Wstaje dzień", "Wstaje dzień", "Info Poranek", "Info Poranek", "Info Poranek", "Info Poranek",
            "Serwis Info", "Pogoda Info", "Serwis Info", "Gość Poranka", "Serwis Info", "Biznes Info",
            "Serwis Info", "Info Dzień", "Info Dzień", "Serwis Info", "Pogoda Info", "Serwis Info",
            "Info Dzień", "Serwis Info", "Teleexpress Extra", "Serwis Info", "O co chodzi?", "Serwis Info",
            "Nie da się ukryć", "Serwis Info", "Wiadomości", "Gość Wiadomości", "Minęła 20", "Minęła 20",
            "W tyle wizji", "W tyle wizji Extra", "Info Wieczór", "Info Wieczór", "Sportowy Wieczór", "Pogoda Info",
            "Serwis Info", "Info Raport", "Minęła 20 (powt.)", "Minęła 20 (powt.)", "W tyle wizji (powt.)", "W tyle wizji Extra (powt.)"
        ],

        // Index 13: TVP Sport
        [
            "Sportowy wieczór (powt.)", "Piłka nożna: PKO BP Ekstraklasa (skróty)", "Boks: Gala KnockOut Boxing Night", "Boks: Gala KnockOut Boxing Night", "Boks: Gala KnockOut Boxing Night", "Magazyn Gol",
            "Poranek z TVP Sport", "Poranek z TVP Sport", "Lekkoatletyka: Diamentowa Liga (powt.)", "Lekkoatletyka: Diamentowa Liga (powt.)", "Tenis: Turniej WTA", "Tenis: Turniej WTA",
            "Tenis: Turniej WTA", "Tenis: Turniej WTA", "Magazyn Sportowy", "Siatkówka: PlusLiga (powt.)", "Siatkówka: PlusLiga (powt.)", "Siatkówka: PlusLiga (powt.)",
            "Piłka nożna: 1. Liga", "Piłka nożna: 1. Liga", "Piłka nożna: 1. Liga", "Piłka nożna: 1. Liga", "Magazyn 1. Ligi", "Sport Flash",
            "Kolarstwo: Tour de Pologne (kronika)", "Piłka ręczna: Orlen Superliga", "Piłka ręczna: Orlen Superliga", "Piłka ręczna: Orlen Superliga", "Studio Sport", "Piłka nożna: PKO BP Ekstraklasa (Na żywo)",
            "Piłka nożna: PKO BP Ekstraklasa (Na żywo)", "Piłka nożna: PKO BP Ekstraklasa (Na żywo)", "Piłka nożna: PKO BP Ekstraklasa (Na żywo)", "Studio Sport", "Siatkówka: Liga Narodów (Na żywo)", "Siatkówka: Liga Narodów (Na żywo)",
            "Siatkówka: Liga Narodów (Na żywo)", "Siatkówka: Liga Narodów (Na żywo)", "Sportowy wieczór", "Ring TVP Sport", "Ring TVP Sport", "Sport Flash",
            "Piłka nożna: Liga Mistrzów (skróty)", "Piłka nożna: Liga Mistrzów (skróty)", "Sportowy wieczór (powt.)", "Retransmisja meczu", "Retransmisja meczu", "Retransmisja meczu"
        ],

        // Index 14: TVN
        [
            "Kuba Wojewódzki (powt.)", "Kuba Wojewódzki (powt.)", "Uwaga! (powt.)", "Co za tydzień (powt.)", "Na Wspólnej (powt.)", "Mango - Telezakupy",
            "Mango - Telezakupy", "Dzień Dobry TVN", "Dzień Dobry TVN", "Dzień Dobry TVN", "Dzień Dobry TVN", "Dzień Dobry TVN",
            "Dzień Dobry TVN", "Ukryta prawda", "Ukryta prawda", "Szpital", "Szpital", "Kuchenne rewolucje (powt.)",
            "Kuchenne rewolucje (powt.)", "19+", "Szkoła", "Szkoła", "Ukryta prawda", "Ukryta prawda",
            "Kuchenne rewolucje", "Kuchenne rewolucje", "Fakty po południu", "Ukryta prawda", "Ukryta prawda", "Fakty",
            "Sport", "Pogoda", "Uwaga!", "Na Wspólnej", "Milionerzy", "Kuchenne rewolucje",
            "Kuchenne rewolucje", "Top Model", "Top Model", "Kuba Wojewódzki", "Kuba Wojewódzki", "Superwizjer",
            "Superwizjer", "Film fabularny", "Film fabularny", "Film fabularny", "Film fabularny", "Uwaga! (powt.)"
        ],

        // Index 15: Polsat
        [
            "Film fabularny", "Film fabularny", "Przyjaciółki (powt.)", "Przyjaciółki (powt.)", "Nasz nowy dom (powt.)", "Nasz nowy dom (powt.)",
            "Nowy dzień z Polsat News", "Nowy dzień z Polsat News", "Nowy dzień z Polsat News", "Malanowski i partnerzy", "Malanowski i partnerzy", "Trudne sprawy",
            "Trudne sprawy", "Dlaczego ja?", "Dlaczego ja?", "Pielęgniarki", "Pielęgniarki", "Pierwsza miłość (powt.)",
            "Pierwsza miłość (powt.)", "Trudne sprawy", "Trudne sprawy", "Dlaczego ja?", "Dlaczego ja?", "Wydarzenia 15:50",
            "Pogoda", "Interwencja", "Na ratunek 112", "Gliniarze", "Gliniarze", "Pierwsza miłość",
            "Pierwsza miłość", "Wydarzenia", "Sport", "Pogoda", "Nasz nowy dom", "Nasz nowy dom",
            "Przyjaciółki", "Przyjaciółki", "Twoja twarz brzmi znajomo", "Twoja twarz brzmi znajomo", "Twoja twarz brzmi znajomo", "Twoja twarz brzmi znajomo",
            "Film fabularny", "Film fabularny", "Film fabularny", "Film fabularny", "Interwencja (powt.)", "Tajemnice losu"
        ],

        // Index 16: Polsat News
        [
            "Wydarzenia (powt.)", "Gość Wydarzeń (powt.)", "Informacje", "Interwencja (powt.)", "Państwo w Państwie (powt.)", "Państwo w Państwie (powt.)",
            "Nowy dzień z Polsat News", "Nowy dzień z Polsat News", "Nowy dzień z Polsat News", "Nowy dzień z Polsat News", "Graffiti", "Nowy dzień z Polsat News",
            "W rytmie dnia", "W rytmie dnia", "W rytmie dnia", "W rytmie dnia", "W rytmie dnia", "W rytmie dnia",
            "W rytmie dnia", "W rytmie dnia", "W rytmie dnia", "W rytmie dnia", "W rytmie dnia", "Wydarzenia 15:50",
            "Pogoda", "Interwencja", "Godziny szczytu", "Godziny szczytu", "Godziny szczytu", "Wydarzenia",
            "Gość Wydarzeń", "Wydarzenia 18:50", "Gość Wydarzeń", "Punkt widzenia", "Punkt widzenia", "Dzień na świecie",
            "Dzień na świecie", "Debata Dnia", "Debata Dnia", "Wydarzenia Wieczorne", "Wydarzenia Wieczorne", "Sport",
            "Pogoda", "Obraz dnia", "Obraz dnia", "Dzień na świecie (powt.)", "Debata Dnia (powt.)", "Debata Dnia (powt.)"
        ],

        // Index 17: TV4
        [
            "Sprawiedliwi - Wydział Kryminalny (powt.)", "Sprawiedliwi - Wydział Kryminalny (powt.)", "Policjantki i Policjanci (powt.)", "Policjantki i Policjanci (powt.)", "STOP Drogówka (powt.)", "STOP Drogówka (powt.)",
            "Kreskówki", "Kreskówki", "Włatcy móch", "Galileo (powt.)", "Galileo (powt.)", "Sekrety sąsiadów",
            "Sekrety sąsiadów", "Detektywi w akcji", "Detektywi w akcji", "STOP Drogówka", "STOP Drogówka", "Septagon",
            "Septagon", "Galileo", "Galileo", "Policjantki i Policjanci (powt.)", "Policjantki i Policjanci (powt.)", "Sprawiedliwi - Wydział Kryminalny (powt.)",
            "Sprawiedliwi - Wydział Kryminalny (powt.)", "Łowcy skarbów. Kto da więcej", "Łowcy skarbów. Kto da więcej", "Galileo", "Galileo", "Policjantki i Policjanci",
            "Policjantki i Policjanci", "Sprawiedliwi - Wydział Kryminalny", "Sprawiedliwi - Wydział Kryminalny", "Włatcy móch", "Film akcji",
            "Film akcji", "Film akcji", "Film akcji", "Film fabularny", "Film fabularny", "Film fabularny",
            "Film fabularny", "STOP Drogówka (powt.)", "STOP Drogówka (powt.)", "Sprawiedliwi - Wydział Kryminalny (powt.)", "Sprawiedliwi - Wydział Kryminalny (powt.)", "Tajemnice losu"
        ],

        // Index 18: TV Puls
        [
            "Lombard. Życie pod zastaw (powt.)", "Lombard. Życie pod zastaw (powt.)", "Dzielnica strachu (powt.)", "Dzielnica strachu (powt.)", "Rodzinny interes (powt.)", "Rodzinny interes (powt.)",
            "Puls Kids: Psi Patrol", "Puls Kids: Świnka Peppa", "Puls Kids: Masza i Niedźwiedź", "Puls Kids: Smerfy", "Puls Kids: Miraculous", "Puls Kids: Tom i Jerry",
            "Zaklinacz psów", "Zaklinacz psów", "Rodzinny interes", "Rodzinny interes", "Lombard. Życie pod zastaw (powt.)", "Lombard. Życie pod zastaw (powt.)",
            "Lombard. Życie pod zastaw (powt.)", "Lombard. Życie pod zastaw (powt.)", "Dzielnica strachu (powt.)", "Dzielnica strachu (powt.)", "Kurierzy", "Kurierzy",
            "Rodzinny interes", "Rodzinny interes", "Lombard. Życie pod zastaw (powt.)", "Lombard. Życie pod zastaw (powt.)", "Lombard. Życie pod zastaw", "Lombard. Życie pod zastaw",
            "Lombard. Życie pod zastaw", "Lombard. Życie pod zastaw", "Dzielnica strachu", "Dzielnica strachu", "Film sensacyjny", "Film sensacyjny",
            "Film sensacyjny", "Film sensacyjny", "Komedia", "Komedia", "Komedia", "Komedia",
            "Thriller", "Thriller", "Thriller", "Thriller", "Lombard. Życie pod zastaw (powt.)", "Lombard. Życie pod zastaw (powt.)"
        ],

        // Index 19: 4FUN.TV
        [
            "4FUN Night", "4FUN Night", "4FUN Night", "4FUN Night", "4FUN Night", "4FUN Night",
            "4FUN Morning", "4FUN Morning", "4FUN Morning", "4FUN Morning", "Poranna rozgrzewka", "Poranna rozgrzewka",
            "Top 20", "Top 20", "4FUN Hits", "4FUN Hits", "Najwięcej muzyki na godzinę", "Najwięcej muzyki na godzinę",
            "4FUN Hits", "4FUN Hits", "Chce się żyć", "Chce się żyć", "Top 20", "Top 20",
            "4FUN Hits", "4FUN Hits", "Najwięcej muzyki na godzinę", "Najwięcej muzyki na godzinę", "Ulubiona 20", "Ulubiona 20",
            "4FUN Hits", "4FUN Hits", "Wieczorna rozgrzewka", "Wieczorna rozgrzewka", "4FUN Party", "4FUN Party",
            "4FUN Party", "4FUN Party", "Imprezowy piątek", "Imprezowy piątek", "4FUN Dance", "4FUN Dance",
            "4FUN Night", "4FUN Night", "4FUN Night", "4FUN Night", "4FUN Night", "4FUN Night"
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
