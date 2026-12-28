
const playbackBtn = document.getElementById('playback-btn')
const playlistToggle = document.getElementById('playlist-toggle')
const playlistContainer = document.getElementById('playlist')

// console.log(playbackBtn)
// console.log(playlistToggle)

// let isPlaying = false
playbackBtn.addEventListener('click', () => {

    if(!window.visualizerAudio) return

    window.visualizerAudio.toggle()
    isPlaying = window.visualizerAudio.isPlaying()

    if (isPlaying) {
        playbackBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
        isPlaying = false
    }
    else {
        playbackBtn.innerHTML = `<i class="fa-solid fa-play"></i>`
        isPlaying = true
    }
})

let playlistToggel_isOpen = false
playlistToggle.addEventListener('click', () => {
    if (playlistToggel_isOpen) {
        playlist.style.display = 'none'
        playlistToggel_isOpen = false
    }
    else {
        playlist.style.display = 'flex'
        playlistToggel_isOpen = true
    }
})


const songs = document.querySelectorAll('.song')
const visualizerDiv = document.getElementById('visualizer')
const main = document.querySelector('main')
const songInfoDiv = document.getElementById('song-info')

const song_details = {
    song1: {
        title: "Sunflower", 
        artists: "Post Malone, Swae Lee",
        track: "./assets/audio/sunflower_postMalone.mp3",
        album_cover: "./assets/album_covers/sunflower_postMalone.jpg",
        bg: "./assets/bg/sunflower_postMalone.jpg"
    },
    song2: {
        title: "Circles", 
        artists: "Post Malone",
        track: "./assets/audio/circles_postMalone.mp3",
        album_cover: "./assets/album_covers/circles_postMalone.jpg",
        bg: "./assets/bg/circles_postMalone.jpg"
    },
    song3: {
        title: "Mourning",
        artists: "Post Malone",
        track: "./assets/audio/mourning_postMalone.mp3",
        album_cover: "./assets/album_covers/mourning_postMalone.jpg",
        bg: "./assets/bg/mourning_postMalone.jpg"
    },
    song4: {
        title: "One Dance",
        artists: "Drake, Wizkid, Kyla",
        track: "./assets/audio/oneDance_drake.mp3",
        album_cover: "./assets/album_covers/oneDance_drake.jpg",
        bg: "./assets/bg/oneDance_drake.jpg"
    },
    song5: {
        title: "No Signal",
        artists: "Juggsi, Kyra",
        track: "./assets/audio/noSignal_juggsi.mp3",
        album_cover: "./assets/album_covers/noSignal_juggsi.jpg",
        bg: "./assets/bg/noSignal_juggsi.jpg"
    },
    song6: {
        title: "Gasolina",
        artists: "Daddy Yankee",
        track: "./assets/audio/gasolina_daddyYankee.mp3",
        album_cover: "./assets/album_covers/gasolina_daddyYankee.jpg",
        bg: "./assets/bg/gasolina_daddyYankee.jpg"
    },
    song7: {
        title: "Peligrosa",
        artists: "FloyyMenor",
        track: "./assets/audio/peligrosa_floyymenor.mp3",
        album_cover: "./assets/album_covers/peligrosa_floyymenor.jpg",
        bg: "./assets/bg/peligrosa_floyymenor.jpg"
    },
    song8: {
        title: "Gata Only",
        artists: "FloyyMenor, Cris MJ",
        track: "./assets/audio/gataOnly_floyymenor.mp3",
        album_cover: "./assets/album_covers/gataOnly_floyymenor.jpg",
        bg: "./assets/bg/gataOnly_floyymenor.jpg"
    },

}


songs.forEach((song) => {
    song.addEventListener('click', async () => {
        let id = song.getAttribute('id')
        let details = song_details[id]
        console.log(id)

        main.style.backgroundImage = `url('${details.bg}')`
        main.style.backgroundSize = `cover`

        songInfoDiv.innerHTML = `<img src="${details.album_cover}" alt="">`


        if (window.visualizerAudio?.loadTrack) {
            await window.visualizerAudio.loadTrack(details.track, true)
        }
        playbackBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
        
    })
})