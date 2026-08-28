let form = document.querySelector("#deadlineForm");

let titleInput = document.querySelector("#taskTitle");

let dateInput = document.querySelector("#deadlineDate");

let deadlineList = document.querySelector("#deadlineList");

let emptyMessage = document.querySelector("#emptyMessage");

let taskCount = document.querySelector("#taskCount");


let deadlines = [];


// Form Submit
form.addEventListener("submit", function (event) {

    event.preventDefault();


    let title = titleInput.value.trim();

    let inputDate = dateInput.value;


    if (title === "" || inputDate === "") {
        return;
    }


    let [year, month, day] = inputDate.split("-");


    // Next day at 12:00 AM = actual expiry
    let subDate = new Date(
        year,
        month - 1,
        Number(day) + 1
    );


    let deadline = {

        id: Date.now(),

        title: title,

        date: inputDate,

        expiry: subDate

    };


    deadlines.push(deadline);


    renderDeadlines();


    form.reset();

});


// Render all deadlines
function renderDeadlines() {

    deadlineList.innerHTML = "";


    if (deadlines.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }


    taskCount.textContent =
        `${deadlines.length} ${deadlines.length === 1 ? "Task" : "Tasks"}`;


    deadlines.forEach(function (deadline) {

        let card = document.createElement("article");

        card.className = "deadline-card";


        card.innerHTML = `

            <div class="card-top">

                <div>

                    <h3>${deadline.title}</h3>

                    <p class="deadline-date">
                        Deadline:
                        ${formatDate(deadline.date)}
                    </p>

                </div>


                <button
                    class="delete-btn"
                    data-id="${deadline.id}">
                    Delete
                </button>

            </div>


            <div
                class="countdown"
                data-expiry="${deadline.expiry.getTime()}">

                Calculating...

            </div>

        `;


        deadlineList.appendChild(card);

    });


    updateCountdowns();

}


// Format Date
function formatDate(date) {

    let [year, month, day] = date.split("-");

    let formattedDate = new Date(
        year,
        month - 1,
        day
    );


    return formattedDate.toLocaleString("en-US", {

        day: "numeric",

        month: "long",

        year: "numeric"

    });

}


// Update countdowns
function updateCountdowns() {

    let countdowns =
        document.querySelectorAll(".countdown");


    let currentDate = new Date();


    countdowns.forEach(function (countdown) {

        let expiryTime =
            Number(countdown.dataset.expiry);


        let difference =
            expiryTime - currentDate.getTime();


        if (difference <= 0) {

            countdown.textContent =
                "Task Date Expired";

            countdown.classList.remove("active");

            countdown.classList.add("expired");

            return;

        }


        let days = Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


        let remaining =
            difference %
            (1000 * 60 * 60 * 24);


        let hours = Math.floor(
            remaining /
            (1000 * 60 * 60)
        );


        remaining =
            remaining %
            (1000 * 60 * 60);


        let minutes = Math.floor(
            remaining /
            (1000 * 60)
        );


        let seconds = Math.floor(
            (remaining % (1000 * 60)) /
            1000
        );


        countdown.textContent =
            `Remaining: ${days} Days
            ${hours} Hours
            ${minutes} Minutes
            ${seconds} Seconds`;


        countdown.classList.remove("expired");

        countdown.classList.add("active");

    });

}


// Delete Deadline
deadlineList.addEventListener(
    "click",
    function (event) {

        if (
            event.target.classList.contains("delete-btn")
        ) {

            let id =
                Number(event.target.dataset.id);


            deadlines =
                deadlines.filter(function (deadline) {

                    return deadline.id !== id;

                });


            renderDeadlines();

        }

    }
);


// Update every second
setInterval(function () {

    updateCountdowns();

}, 1000);