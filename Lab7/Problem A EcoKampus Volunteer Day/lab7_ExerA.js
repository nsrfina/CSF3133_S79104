/* ==========================
   Automatic Slideshow
========================== */

let slideIndex = 0;

function showSlides() {

    let slides =
        document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }

    slideIndex++;

    if (slideIndex > slides.length) {

        slideIndex = 1;

    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}

showSlides();

/* ==========================
   Progress Bar
========================== */

let progress = 0;

const joinBtn =
    document.getElementById("join");

const resetBtn =
    document.getElementById("reset");

joinBtn.addEventListener("click", function () {

    if (progress < 100) {

        progress += 20;

        if (progress > 100) {

            progress = 100;

        }

        document.getElementById("bar").style.width =
            progress + "%";

        document.getElementById("percentage").textContent =
            progress + "%";
    }

    if (progress === 100) {

        document.getElementById("message").textContent =
            "Registration full!";

        joinBtn.disabled = true;
    }
});

/* ==========================
   Reset Button
========================== */

resetBtn.addEventListener("click", function () {

    progress = 0;

    document.getElementById("bar").style.width =
        "0%";

    document.getElementById("percentage").textContent =
        "0%";

    document.getElementById("message").textContent =
        "";

    joinBtn.disabled = false;
});

/* ==========================
   FAQ Section
========================== */

const collapsibles =
    document.querySelectorAll(".collapsible");

collapsibles.forEach(function (button) {

    button.addEventListener("click", function () {

        const content =
            this.nextElementSibling;

        if (content.style.display === "block") {

            content.style.display = "none";

        } else {

            content.style.display = "block";

        }

    });

});