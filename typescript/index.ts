let iconNavBar :HTMLElement | null = document.getElementById("iconNavBar");
iconNavBar?.addEventListener("mouseenter", showNavBar);
let navBar :HTMLElement | null = document.getElementById("navBar");
let divMainPage :HTMLElement | null = document.getElementById("mainPage");
divMainPage?.addEventListener("mouseenter", hideNavBar);

function showNavBar(){
 navBar?.classList.replace("navBarDontShow", "navBarShow")
}

function hideNavBar() {
    navBar?.classList.replace("navBarShow", "navBarDontShow")
}