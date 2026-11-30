const hour = document.getElementById("hour")
setInterval(() => {
    const data = new Date()
    hour.innerHTML = data.getHours()
},1000)

const minute = document.getElementById("minute")
setInterval(() => {
 const data =new Date()
 minute.innerHTML = data.getMinutes()
},1000)

const secund = document.getElementById("secund")

setInterval(() => {
    const date = new Date()
    secund.innerHTML = date.getSeconds()
}, 1000)






