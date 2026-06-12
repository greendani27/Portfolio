let iconNavBar :HTMLElement | null = document.getElementById("iconNavBar");
iconNavBar?.addEventListener("mouseover", showNavBar);
let navBar :HTMLElement | null = document.getElementById("navBar");
navBar?.addEventListener("mouseout", hideNavBar);

function showNavBar(){
 navBar?.classList.replace("navBarDontShow", "navBarShow")
}

function hideNavBar() {
    navBar?.classList.replace("navBarShow", "navBarDontShow")
}