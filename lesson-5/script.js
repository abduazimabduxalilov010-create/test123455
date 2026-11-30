const body = document.querySelector("body")
const nav =  document.querySelector("#nav")
function DarkMode() {
    body.classList.add("bg-base-content")
    nav.classList.add("bg-primary", "text-red-400", "btn-white")
}


function LightMode() {
    body.classList.remove("bg-base-content")
    nav.classList.remove("bg-primary", "text-red-400", "btn-white")
}



