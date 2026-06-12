"use strict";
let iconNavBar = document.getElementById("iconNavBar");
iconNavBar?.addEventListener("mouseover", showNavBar);
let navBar = document.getElementById("navBar");
navBar?.addEventListener("mouseout", hideNavBar);
function showNavBar() {
    navBar?.classList.replace("navBarDontShow", "navBarShow");
}
function hideNavBar() {
    navBar?.classList.replace("navBarShow", "navBarDontShow");
}
