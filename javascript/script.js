document.getElementById("toggle").onclick = function () {

    let menu = document.querySelector(".menu");

    if (menu.style.display == "none") {
        menu.style.display = "inline";
    } else {
        menu.style.display = "none";
    }

}


