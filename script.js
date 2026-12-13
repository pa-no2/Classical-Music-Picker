var musicList = {
    piano: [
        "Piano Concerto No. 2 - Sergei Rachmaninoff",
        "Piano Concerto No. 1 - Frédéric Chopin",
        "Piano Concerto No. 21 - Wolfgang Amadeus Mozart",
        "Piano Concerto No. 5 'Emperor' - Ludwig van Beethoven"
    ],
    violin: [
        "Violin Concerto in D Major - Pyotr Ilyich Tchaikovsky",
        "Violin Concerto in E Minor - Felix Mendelssohn",
        "The Four Seasons: 'Winter' - Antonio Vivaldi",
        "Violin Concerto No. 1 - Max Bruch"
    ],
    symphony: [
        "Symphony No. 9 'From the New World' - Antonín Dvořák",
        "Symphony No. 5 - Ludwig van Beethoven",
        "Symphony No. 40 - Wolfgang Amadeus Mozart",
        "Symphony No. 6 'Pathétique' - Pyotr Ilyich Tchaikovsky"
    ]
};

var lastPick = "";

function pickSong() {
    var selected = document.getElementById("category").value;
    var songs = musicList[selected];

    var randomIndex = Math.floor(Math.random() * songs.length);
    var chosen = songs[randomIndex];
    if (chosen === lastPick) {
        randomIndex = (randomIndex + 1) % songs.length;
        chosen = songs[randomIndex];
    }

    lastPick = chosen;
    document.getElementById("result").innerHTML = "Listen to: " + chosen;
}
