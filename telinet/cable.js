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
        "index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8",
        "https://pluto.tv/us/watch/live-tv/#31215",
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
        ["00SREPLAY", "Movie"],
        ["TOON", "Cartoons"],
        ["COMEDY", "TV Show"],
        ["AWE", "Travel content"],
        ["VEVO2k", "Music Video"],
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
