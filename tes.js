let text = document.getElementById("text")
let darkBtn = document.getElementById("darkBtn")
let redBtn = document.getElementById("redBtn")
let body = document.body

darkBtn.addEventListener("click", () => {
    if(text.textContent === "Light Mode") {
        text.textContent = "Dark Mode"
        body.classList.add("dark")
    } else if (text.textContent === "Dark Mode") {
        text.textContent = "Light Mode"
        body.classList.add("dark")
        body.classList.remove("dark")
    }
})

redBtn.addEventListener("click", () => {
    if(body.classList.contains("red")) {
        body.classList.remove("red")
    } else {
        body.classList.add("red")
        body.classList.remove("dark")
    }
})

// redBtn.addEventListener("click", () => {
//     if()
// })