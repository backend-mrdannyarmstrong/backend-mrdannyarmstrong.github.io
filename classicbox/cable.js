function getchannels() {
    let channels = [
    "index4.html",
    "index4.html",
    "index3.html#https://pbs.lls.cdn.pbs.org/est/index.m3u8",
    "index2.html#https://www.newsnationnow.com/news-nation-live/",
    "index2.html#https://xl.weatherstar.dev/",
    "index2.html#https://pluto.tv/us/watch/live-tv/category/movies-us/#18450",
    "index3.html#https://tvsen3.aynaott.com/5fUWDMxZ/index.m3u8",
    "index3.html#https://retroblast.tv/hls/stream.m3u8",
    "index3.html#https://pbs.lls.cdn.pbs.org/wst/index.m3u8",
    "index2.html#https://pluto.tv/us/watch/live-tv/#31215",
    "index.html"
];

    return channels;
}

function getchinfo() {
    let chinfodb = [
        ["CHN", "No Information available"],
        ["CHN", "No Information available"],
        ["PBS", "General content"],
        ["NEWSNAT", "News Nation Live"],
        ["TWC", "Local on the 8"],
        ["00SREPLAY", "Movie"],
        ["COMEDY", "TV Show"],
        ["TOON", "Cartoons"],
        ["TOONAMI", "Cartoons or Anime"],
        ["VEVO2k", "Music Video"],
        ["CHN", "No Information available"],
    ];
    return chinfodb;
}

function getschedule() {
    const schedule = [

        Array(48).fill("No Information available"),

        Array(48).fill("No Information available"),

        [
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program"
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
            "ATHF", "Tom Goes to the Mayor", "Hellsing", "Bleach TYBW", "Black Lagoon", "Cowboy Bebop",
            "Adult Halloween Specials", "Family Guy", "On Cinema", "Robot Chicken", "Aqua Teen", "King of the Hill",
            "Bleach TYBW", "JoJo's Bizarre Adventure", "Inuyasha", "Lupin the Third Part II", "Case Closed", "Animaniacs",
            "Power Rangers", "Batman TAS", "X-Men TAS", "Totally Spies", "Code Lyoko", "TMNT (2003)",
            "Teen Titans", "Pokemon Advanced", "Yu-Gi-Oh! GX", "Tom and Jerry", "Duck Dodgers", "Robot Boy",
            "Johnny Bravo", "Billy and Mandy", "Ed Edd n Eddy", "Camp Lazlo", "PPG", "Fosters",
            "Dexters Lab", "Scooby-Doo", "Courage", "Pokémon Advanced", "Yu-Gi-Oh! DM", "Sailor Moon",
            "YuYu", "Gundam Wing", "Justice League", "Zatch Bell", "DBZ (Run A)", "One Piece",
            "Naruto/Shippuden", "Fosters", "KND", "Billy and Mandy", "Hi Hi Puffy Ami Yumi", "Ed Edd n Eddy",
            "Yu-Gi-Oh! DM", "Teen Titans", "DBZ (Run B)", "Naruto", "Adult Halloween Specials", "Family Guy",
            "Robot Chicken"
        ],

        [
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program",
            "Program", "Program", "Program", "Program", "Program", "Program"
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
