"use strict";
let iconNavBar = document.getElementById("iconNavBar");
iconNavBar?.addEventListener("mouseenter", showNavBar);
let navBar = document.getElementById("navBar");
let divMainPage = document.getElementById("mainPage");
divMainPage?.addEventListener("mouseenter", hideNavBar);
function showNavBar() {
    navBar?.classList.replace("navBarDontShow", "navBarShow");
}
function hideNavBar() {
    navBar?.classList.replace("navBarShow", "navBarDontShow");
}
