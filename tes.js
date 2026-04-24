let text = document.getElementById("text")
let darkBtn = document.getElementById("darkBtn")
let redBtn = document.getElementById("redBtn")
let body = document.body

darkBtn.addEventListener("click", () => {
    if(text.textContent === "Light Mode") {
        text.textContent = "Dark Mode"
        body.classList.add("darkBtn")
    }else {
        text.textContent = "Light Mode"
        body.classList.remove("darkBtn")
    }
})

