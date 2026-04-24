let body = document.body;
let info = document.getElementById("info")
let mode = document.getElementById("mode")
let home = document.getElementById("home")

const themes = ["dark","red","green","blue","purple","yellow"]

const darkLimit = 5;
let darkCounter = 0;
let darkRemainingLeft = darkLimit;



const resetThemes = () => {
    body.classList.remove(...themes)
}

const darkMode = () => {

    if(darkRemainingLeft == 0) {
        info.textContent = "Jatah Fitur Darkmode Anda Sudah Habis"
        mode.style.display = "none"
        home.textContent = "Restart"
        return
    }

    
    if(body.classList.contains("dark")) {
        resetThemes()
        info.textContent = "Light Mode Sedang Digunakan"
        mode.textContent = "Dark Mode"
        return
    }

    resetThemes()

    darkCounter += 1
    darkRemainingLeft = darkLimit - darkCounter

    info.textContent = `Darkmode dipakai ${darkCounter}x, tersisa ${darkRemainingLeft}`

    body.classList.add("dark")
    mode.textContent = "Light Mode"
}

const reRender = () => {
    location.reload()
}

const redMode = () => {
    resetThemes()
    info.textContent = "Red Mode Sedang Digunakan"
    body.classList.add("red")
}

const blueMode = () => {
    resetThemes()
    info.textContent = "Blue Mode Sedang Digunakan"
    body.classList.add("blue")
}

const greenMode = () => {
    resetThemes()
    info.textContent = "Green Mode Sedang Digunakan"
    body.classList.add("green")
}

const purpleMode = () => {
    resetThemes()
    info.textContent = "Purple Mode Sedang Digunakan"
    body.classList.add("purple")
}

const yellowMode = () => {
    resetThemes()
    info.textContent = "Yellow Mode Sedang Digunakan"
    body.classList.add("yellow")
}