

const hour = document.querySelector(".hours")
const minute = document.querySelector(".minutes")

setInterval(() => {
    const data = new Date()

    hour.innerHTML = data.getHours()
    minute.innerHTML = data.getMinutes()

}, 1000)
