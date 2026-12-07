function getchannels() {
    let channels = [
        "index4.html",
        "index4.html",
        "index2.html#https://www.wwlp.com/watch-live/",
        "index2.html#https://www.newsnationnow.com/news-nation-live/",
        "index2.html#https://xl.weatherstar.dev/",
        "index2.html#https://pluto.tv/us/watch/live-tv/category/movies-us/#18450",
        "index3.html#cn&as",
        "index3.html#https://tvsen3.aynaott.com/5fUWDMxZ/index.m3u8",
        "index3.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8",
        "index2.html#https://pluto.tv/us/watch/live-tv/#31215",
        "index.html"
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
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


function getschedule() {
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
            "Cuomo", "Cuomo", "On Balance With Leland Vittert", "On Balance With Leland Vittert", "Katie Pavlich Tonight", "Katie Pavlich Tonight",
            "Cuomo", "Cuomo", "On Balance With Leland Vittert", "On Balance With Leland Vittert", "Katie Pavlich Tonight", "Katie Pavlich Tonight",
            "Morning in America With Markie Martin", "Morning in America With Markie Martin", "Morning in America With Markie Martin", "Morning in America With Markie Martin", "Morning in America With Markie Martin", "Morning in America With Markie Martin",
            "NewsNation Live With Marni Hughes", "NewsNation Live With Marni Hughes", "NewsNation Live With Marni Hughes", "NewsNation Live With Marni Hughes", "NewsNation Live With Marni Hughes", "NewsNation Live With Marni Hughes",
            "NewsNation Live With Nichole Berlie", "NewsNation Live With Nichole Berlie", "NewsNation Live With Nichole Berlie", "NewsNation Live With Nichole Berlie", "NewsNation Live With Nichole Berlie", "NewsNation Live With Nichole Berlie",
            "NewsNation Live With Connell McShane", "NewsNation Live With Connell McShane", "NewsNation Live With Connell McShane", "NewsNation Live With Connell McShane", "NewsNation Live With Connell McShane", "NewsNation Live With Connell McShane",
            "The Hill with Blake Burman", "The Hill with Blake Burman", "Elizabeth Vargas Reports", "Elizabeth Vargas Reports", "Cuomo", "Cuomo",
            "On Balance With Leland Vittert", "On Balance With Leland Vittert", "Katie Pavlich Tonight", "Katie Pavlich Tonight", "Jesse Weber Live", "Jesse Weber Live"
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
            "Wind Breaker", "Gachiakuta", "One Piece", "One Piece", "IGPX", "Lazarus",
            "Blue Exorcist: Kyoto Saga", "Rooster Fighter", "American Dad!", "American Dad!", "Invincible Fight Girl", "Invincible Fight Girl",
            "Tom and Jerry", "Tom and Jerry", "Looney Tunes", "Looney Tunes", "The Scooby-Doo Show", "The Scooby-Doo Show",
            "What's New Scooby-Doo?", "What's New Scooby-Doo?", "Tiny Toons Looniversity", "Tiny Toons Looniversity", "Grizzy and the Lemmings", "We Baby Bears",
            "We Bare Bears", "Clarence", "Clarence", "The Amazing World of Gumball", "Teen Titans Go!", "Teen Titans Go!",
            "Teen Titans Go!", "Teen Titans Go!", "Teen Titans Go!", "Teen Titans Go!", "Bob's Burgers", "Bob's Burgers",
            "Bob's Burgers", "Bob's Burgers", "Bob's Burgers", "Family Guy", "Family Guy", "Family Guy",
            "Family Guy", "Rick and Morty", "Rick and Morty", "Rick and Morty", "Rick and Morty", "Rick and Morty"
        ],

        [
            "Mike Judge's Beavis and Butt-Head", "South Park", "South Park", "South Park", "South Park", "South Park",
            "South Park", "South Park", "South Park", "South Park", "South Park", "South Park",
            "South Park", "South Park", "South Park", "South Park", "South Park", "South Park",
            "South Park", "South Park", "South Park", "South Park", "South Park", "South Park",
            "South Park", "South Park", "South Park", "Mike Judge's Beavis and Butt-Head", "Seinfeld", "Seinfeld",
            "Seinfeld", "Seinfeld", "Seinfeld", "Seinfeld", "The Office", "The Office",
            "The Office", "The Office", "The Office", "The Office", "The Office", "The Office",
            "The Office", "The Office", "The Office", "The Office", "The Daily Show", "Family Guy"
        ],

        [
            "Dream Cruises", "Dream Cruises", "Private Islands", "Top Travel", "5 Star Getaways", "5 Star Getaways",
            "Travel in Style", "Road Less Traveled", "Road Less Traveled", "Behind the Gates", "Find Me a Luxury Home", "Selling Mega Mansions",
            "Behind the Gates", "Luxury Property Wars", "Road Less Traveled", "Road Less Traveled", "Tasting America", "Wardens",
            "Find Me a Vacation Home", "Blue World", "Find Me a Vacation Home", "Jet Set", "Behind the Gates", "Selling Mega Mansions",
            "5 Star Getaways", "5 Star Getaways", "Selling Mega Mansions", "Top Million Dollar Agent", "Find Me a Luxury Home", "Top Million Dollar Agent",
            "Dream Cruises", "Dream Cruises", "Behind the Gates", "Behind the Gates", "Selling Jets", "Selling Yachts",
            "Find Me a Vacation Home", "Jet Set", "Behind the Gates", "Behind the Gates", "Behind the Gates", "Behind the Gates",
            "Selling Mega Mansions", "Top Million Dollar Agent", "Find Me a Luxury Home", "Top Million Dollar Agent", "Dream Cruises", "Dream Cruises"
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

    return schedule;
}
