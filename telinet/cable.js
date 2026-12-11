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
        "index3.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8",
        "index2.html#https://pluto.tv/us/watch/live-tv/#31215",
        "index3.html#https://streaming-live.rtp.pt/liverepeater/rtp1HD.smil/playlist.m3u8",
        "index3.html#https://streaming-live.rtp.pt/liverepeater/rtp2HD.smil/playlist.m3u8",
        "index3.html#https://streaming-live.rtp.pt/livetvhlsDVR/rtpnHDdvr.smil/playlist.m3u8",
        "index2.html#https://sic.pt/direto",
        "index3.html#tvi",
        "index3.html#tvific",
        "index3.html#tvirel",
        "index3.html#tvivp",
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
    tviurl = tviget(1);
    tviurl = "index3.html#" + tviurl;
    channels[14] = tviurl;
    tvificurl = tviget(2);
    tvificurl = "index3.html#" + tvificurl;
    channels[15] = tvificurl;
    tvirelurl = tviget(3);
    tvirelurl = "index3.html#" + tvirelurl;
    channels[16] = tvirelurl;
    tvivmsurl = tviget(4);
    tvivmsurl = "index3.html#" + tvivmsurl;
    channels[17] = tvivmsurl;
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
        "index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8",
        "https://pluto.tv/us/watch/live-tv/#31215",
        "index2.html#https://streaming-live.rtp.pt/liverepeater/rtp1HD.smil/playlist.m3u8",
        "index2.html#https://streaming-live.rtp.pt/liverepeater/rtp2HD.smil/playlist.m3u8",
        "index2.html#https://streaming-live.rtp.pt/livetvhlsDVR/rtpnHDdvr.smil/playlist.m3u8",
        "https://sic.pt/direto",
        "index2.html#tvi",
        "index2.html#tvific",
        "index2.html#tvirel",
        "index2.html#tvivp",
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
    tviurl = tviget(1);
    tviurl = "index2.html#" + tviurl;
    channels[14] = tviurl;
    tvificurl = tviget(2);
    tvificurl = "index2.html#" + tvificurl;
    channels[15] = tvificurl;
    tvirelurl = tviget(3);
    tvirelurl = "index2.html#" + tvirelurl;
    channels[16] = tvirelurl;
    tvivmsurl = tviget(4);
    tvivmsurl = "index2.html#" + tvivmsurl;
    channels[17] = tvivmsurl;
    return channels;
}

function getchinfo() {
    let chinfodb = [
        ["CHN", "No Information available"],
        ["CHN", "No Information available"],
        ["WWLP", "Local News"],
        ["NEWSNAT", "News Nation Live"],
        ["TWC", "Local on the 8"],
        ["00SREPLAY", "Movie"],
        ["TOON", "Cartoons"],
        ["COMEDY", "TV Show"],
        ["AWE", "Travel content"],
        ["VEVO2k", "Music Video"],
        ["RTP 1", "Conteúdo geral"],
        ["RTP 2", "Conteúdo variado"],
        ["RTP Notícias", "Notícias 24 horas por dia, 7 dias por semana."],
        ["SIC", "Telenovelas"],
        ["TVI", "Telenovelas e programas de reality show"],
        ["TVI Ficção", "Telenovelas"],
        ["TVI Reality", "programas de reality show"],
        ["V+", "Telenovelas e programas de reality show"],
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
            "https://epg.pw/api/epg.xml?channel_id=465071"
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

        [
            "Programação da Madrugada", "Programação da Madrugada", "Repetição Ficção Nacional", "Repetição Ficção Nacional", "Documentário RTP", "Documentário RTP",
            "Notícias / Repetição", "Notícias / Repetição", "Euronews", "Euronews", "Televendas / Repetição", "Televendas / Repetição",
            "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal",
            "Bom Dia Portugal", "Bom Dia Portugal", "Praça da Alegria", "Praça da Alegria", "Praça da Alegria", "Praça da Alegria",
            "Praça da Alegria", "Praça da Alegria", "Jornal da Tarde", "Jornal da Tarde", "Jornal da Tarde", "Telenovela / Ficção",
            "Telenovela / Ficção", "A Nossa Tarde", "A Nossa Tarde", "A Nossa Tarde", "A Nossa Tarde", "Portugal em Direto",
            "Portugal em Direto", "Portugal em Direto", "O Preço Certo", "O Preço Certo", "Telejornal", "Telejornal",
            "Prime Time / Concurso", "Prime Time / Concurso", "Série / Ficção Nacional", "Série / Ficção Nacional", "Debate / Informação", "Debate / Informação"
        ],

        [
            "The Daily Show", "Série Internacional", "Série Internacional", "Documentário", "Documentário", "Música / Palcos",
            "Música / Palcos", "Repetição Cultural", "Repetição Cultural", "Euronews", "Euronews", "Euronews",
            "Euronews", "Euronews", "Zig Zag", "Zig Zag", "Zig Zag", "Zig Zag",
            "Zig Zag", "Zig Zag", "Sociedade Civil", "Sociedade Civil", "Magazine Cultural", "Documentário",
            "Documentário", "Visita Guiada / Cultura", "Série / Ficção", "Série / Ficção", "Zig Zag", "Zig Zag",
            "Zig Zag", "Zig Zag", "Zig Zag", "Zig Zag", "Zig Zag", "Zig Zag",
            "Zig Zag", "Zig Zag", "Zig Zag", "Zig Zag", "Documentário", "Documentário",
            "Folha de Sala", "Jornal 2", "Série Europeia", "Série Europeia", "Cinema / Cultura", "Cinema / Cultura"
        ],

        [
            "24 Horas", "24 Horas", "Jornal da Meia-Noite", "Jornal da Meia-Noite", "Notícias / Repetição", "Notícias / Repetição",
            "Notícias / Repetição", "Notícias / Repetição", "Notícias / Repetição", "Notícias / Repetição", "Euronews", "Euronews",
            "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal", "Bom Dia Portugal",
            "Bom Dia Portugal", "Bom Dia Portugal", "Notícias 10H", "Notícias 10H", "Notícias 11H", "Notícias 11H",
            "Notícias 12H", "Notícias 12H", "Jornal da Tarde", "Jornal da Tarde", "Notícias 14H", "Notícias 14H",
            "Notícias 15H", "Notícias 15H", "Notícias 16H", "Notícias 16H", "Notícias 17H", "Notícias 17H",
            "360º", "360º", "360º", "360º", "Telejornal", "Telejornal",
            "Grande Entrevista / Debate", "Grande Entrevista / Debate", "Jornal 2", "Debate / Análise", "24 Horas", "24 Horas"
        ],

        [
            "Telenovela Internacional", "Telenovela Internacional", "Passadeira Vermelha", "Passadeira Vermelha", "Passadeira Vermelha", "Cinema / Repetição",
            "Cinema / Repetição", "Televendas", "Televendas", "Televendas", "Televendas", "Televendas",
            "Edição da Manhã", "Edição da Manhã", "Edição da Manhã", "Edição da Manhã", "Alô Portugal", "Alô Portugal",
            "Alô Portugal", "Alô Portugal", "Casa Feliz", "Casa Feliz", "Casa Feliz", "Casa Feliz",
            "Casa Feliz", "Casa Feliz", "Primeiro Jornal", "Primeiro Jornal", "Primeiro Jornal", "Linha Aberta",
            "Linha Aberta", "Júlia", "Júlia", "Júlia", "Júlia", "Telenovela da Tarde",
            "Telenovela da Tarde", "Entretenimento / Diário", "Entretenimento / Diário", "Entretenimento / Diário", "Jornal da Noite", "Jornal da Noite",
            "Jornal da Noite", "Telenovela Prime Time", "Telenovela Prime Time", "Telenovela Noite", "Telenovela Noite", "Telenovela Extra"
        ],

        [
            "Reality Show - Extra", "Reality Show - Extra", "Reality Show - Ligação à Casa", "Reality Show - Ligação à Casa", "Telenovela Repetição", "Telenovela Repetição",
            "TV Shop", "TV Shop", "TV Shop", "TV Shop", "TV Shop", "TV Shop",
            "Diário da Manhã", "Diário da Manhã", "Diário da Manhã", "Diário da Manhã", "Diário da Manhã", "Diário da Manhã",
            "Diário da Manhã", "Diário da Manhã", "Dois às 10", "Dois às 10", "Dois às 10", "Dois às 10",
            "Dois às 10", "Dois às 10", "TVI Jornal", "TVI Jornal", "TVI Jornal", "A Sentença",
            "A Sentença", "Goucha", "Goucha", "Goucha", "Goucha", "Reality Show - Última Hora",
            "Reality Show - Última Hora", "Reality Show - Diário", "Reality Show - Diário", "Concurso / Entretenimento", "Jornal Nacional", "Jornal Nacional",
            "Jornal Nacional", "Telenovela Prime Time", "Telenovela Prime Time", "Telenovela Noite", "Telenovela Noite", "Reality Show - Extra"
        ],

        [
            "Telenovela Clássica", "Telenovela Clássica", "Série Juvenil", "Série Juvenil", "Telenovela Repetição", "Telenovela Repetição",
            "Sitcom Nacional", "Sitcom Nacional", "Série Policial", "Série Policial", "Magazine Ficção", "Magazine Ficção",
            "Telenovela Manhã", "Telenovela Manhã", "Telenovela Manhã", "Telenovela Manhã", "Série Juvenil", "Série Juvenil",
            "Série Juvenil", "Série Juvenil", "Sitcom Nacional", "Sitcom Nacional", "Telenovela Clássica", "Telenovela Clássica",
            "Telenovela Clássica", "Telenovela Clássica", "Série Policial", "Série Policial", "Série Policial", "Série Policial",
            "Telenovela Tarde", "Telenovela Tarde", "Telenovela Tarde", "Telenovela Tarde", "Série Juvenil", "Série Juvenil",
            "Série Juvenil", "Série Juvenil", "Sitcom Nacional", "Sitcom Nacional", "Telenovela Prime Time", "Telenovela Prime Time",
            "Telenovela Prime Time", "Telenovela Prime Time", "Série Policial", "Série Policial", "Telenovela Noite", "Telenovela Noite"
        ],

        [
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa",
            "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa", "Em Direto da Casa"
        ],

        [
            "Cinema / Ficção", "Cinema / Ficção", "Telenovela", "Telenovela", "Sitcom / Comédia", "Sitcom / Comédia",
            "TV Shop", "TV Shop", "Série Policial", "Série Policial", "Série Policial", "Série Policial",
            "Série Policial", "Série Policial", "V+ Notícias", "V+ Notícias", "Bom Dia Alegria", "Bom Dia Alegria",
            "Bom Dia Alegria", "Bom Dia Alegria", "Bom Dia Alegria", "Bom Dia Alegria", "Telenovela", "Telenovela",
            "Série Juvenil", "Série Juvenil", "Série Juvenil", "Série Juvenil", "V+ Fama", "V+ Fama",
            "V+ Fama", "V+ Fama", "Telenovela", "Telenovela", "Série Policial", "Série Policial",
            "Série Policial", "Série Policial", "Telenovela", "Telenovela", "V+ Futebol / Debate", "V+ Futebol / Debate",
            "V+ Futebol / Debate", "V+ Futebol / Debate", "Cinema / Série", "Cinema / Série", "V+ Fama (Repetição)", "V+ Fama (Repetição)"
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

function tviget(flagger) {
    let url = "";
    if (flagger == 1) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI.m3u8";
    }
    if (flagger == 2) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Ficcao.m3u8";
    }
    if (flagger == 3) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Reality.m3u8";
    }
    if (flagger == 4) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/Vmais_TVI.m3u8";
    }
    if (flagger == 5) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/CNN_Portugal.m3u8";
    }
    
    try {
        xhr = new XMLHttpRequest();
        xhr.open("GET", url, false); 
        xhr.send(null);
function tviget(flagger) {
    let url = "";
    if (flagger == 1) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI.m3u8";
    }
    if (flagger == 2) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Ficcao.m3u8";
    }
    if (flagger == 3) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Reality.m3u8";
    }
    if (flagger == 4) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/Vmais_TVI.m3u8";
    }
    if (flagger == 5) {
        url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/CNN_Portugal.m3u8";
    }
    
    try {
        xhr = new XMLHttpRequest();
        xhr.open("GET", url, false); 
        xhr.send(null);

        if (xhr.status === 200) {
            match = xhr.responseText.match(/https:\/\/\S+/);
            if (match) {
                return match[0];
            }
        }
    } catch (error) {
        console.error("Failed to fetch GitHub file synchronously:", error);
    }
    
    return null;
}

        if (xhr.status === 200) {
            match = xhr.responseText.match(/https:\/\/\S+/);
            if (match) {
                return match[0];
            }
        }
    } catch (error) {
        console.error("Failed to fetch GitHub file synchronously:", error);
    }
    
    return null;
}