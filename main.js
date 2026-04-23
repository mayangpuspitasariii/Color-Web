 let body = document.body;
 let info = document.getElementById("info")
 let mode = document.getElementById("mode")
 let home = document.getElementById("home")

const darkLimit = 5;
const redLimit = 1;
let darkCounter = 0;
let darkRemainingLeft;



const darkMode = () => {
    
    if(darkRemainingLeft == 1) {
        info.textContent = " Jatah Fitur Darkmode Anda Sudah Habis"
        mode.style.display = "none"
        home.textContent = "Restart" 
        return;
    }
    darkCounter += 1;
    darkRemainingLeft = darkLimit - darkCounter;

    // render ke info 
    info.textContent = `Darkmode di pakai ${darkCounter}x, tersisa ${darkRemainingLeft}`
    body.classList.toggle("dark")
}

const reRender = () => {
    location.reload();
}

const redMode = () => {
    
    info.textContent = `Red Mode Sedang Digunakan`
    body.classList.toggle("red")
}

const blueMode = () => {
    info.textContent = `Blue Mode Sedang Digunakan`
    body.classList.toggle("blue")
}

const greenMode = () => {
    info.textContent = `Green Mode Sedang Digunakan`
    body.classList.toggle("green")
}

const purpleMode = () => {
    info.textContent = `Purple Mode Sedang Digunakan`
    body.classList.toggle("purple")
}

const yellowMode = () => {
    info.textContent = `Yellow Mode Sedang Digunakan`
    body.classList.toggle("yellow")
}



darkMode()