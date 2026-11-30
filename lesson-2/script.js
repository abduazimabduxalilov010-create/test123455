const title = document.querySelector("#title")
const age = document.getElementById("age")
const manzil = document.getElementById("manzil")
const nechakishi = document.getElementById("nechakishi")
const raqam = document.getElementById("raqam")
const ism = document.getElementById("ism")




let fullname = prompt("Ismingizni kiriting")
let userage = +prompt("Yoshingizni kiriting")
let usermanzil = prompt("Manzilingizni kiriting")
let userfamily = prompt("Oilada necha kishisizlar?")
let usernumber = prompt("Raqamingizni kiriting")
let userlovelyperson = prompt("Sevganingizning ismini kiriting")




title.innerHTML = fullname
age.innerHTML = userage
manzil.innerHTML = usermanzil
nechakishi.innerHTML = userfamily
raqam.innerHTML = usernumber
ism.innerHTML = userlovelyperson