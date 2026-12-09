/* Progress Bar Function */

const fields = document.querySelectorAll(
    "#name, #email, #phone, #activity"
);

function updateProgress() {

    let completed = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completed++;
        }

    });

    let percentage = completed * 25;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "%";

    if (percentage === 100) {

        document.getElementById("readyMessage").textContent =
            "Ready to submit!";

    } else {

        document.getElementById("readyMessage").textContent =
            "";

    }
}

fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});