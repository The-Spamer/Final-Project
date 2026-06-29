let death_count = document.querySelector(".death_count")

let Death_Count = 0
death_count.textContent = Death_Count
let death = addEventListener("keypress", (e) => {
  if (e.key == "d"){
    Death_Count = Death_Count + 1;
    death_count.textContent = Death_Count
  }  
})


let profile = document.querySelector(".profile_menu")
let stats = document.querySelector(".menu_button")
let connection = document.querySelector(".connection")
let stats_joueur=document.querySelector(".stats")
let connection_darken = document.querySelector("#darken")
let stats_modal = document.querySelector("#stats-modal")
let menu = document.querySelector(".menu")

stats.addEventListener("click", () => {
  stats_joueur.classList.remove("hidden")
  menu.classList.add("hidden")
})

profile.addEventListener("click", () => {
  connection.classList.remove("hidden")
  menu.classList.add("hidden")
})


connection_darken.addEventListener("click", () => {
  connection.classList.add("hidden")
  menu.classList.remove("hidden")
})

// hide on click
stats_modal.addEventListener("click", () => {
  stats_joueur.classList.add("hidden")
  menu.classList.remove("hidden")
})

let toggle_visibility = document.querySelector(".toggle_visibility")
toggle_visibility.addEventListener("click", () => {
  let x = document.getElementById("myInput");
  let visibility = document.querySelector(".visibility")
  let invisibility = document.querySelector(".invisibility")
  if (x.type === "password") {
    x.type = "text";
    toggle_visibility.classList.remove("bg-white")
    toggle_visibility.classList.remove("hover:bg-gray-300")
    toggle_visibility.classList.add("bg-black")
    visibility.classList.add("hidden")
    invisibility.classList.remove("hidden")
  } else {
    x.type = "password";
    toggle_visibility.classList.add("bg-white")
    toggle_visibility.classList.add("hover:bg-gray-300")
    toggle_visibility.classList.remove("bg-black")
    visibility.classList.remove("hidden")
    invisibility.classList.add("hidden")
  }
})

let start_button = document.querySelector(".start_button")
let difficulty = document.querySelector(".difficulty")
let back = document.querySelector(".back")

start_button.addEventListener("click", () => {
  start_button.classList.add("hidden")
  difficulty.classList.remove("hidden")
  difficulty.classList.add("flex")
  back.classList.remove("hidden")
  menu.classList.add("hidden")
})

back.addEventListener("click", () => {
  start_button.classList.remove("hidden")
  difficulty.classList.add("hidden")
  difficulty.classList.remove("flex")
  back.classList.add("hidden")
  menu.classList.remove("hidden")
})

