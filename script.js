// ===================================
// CAMPUS CONNECT - JAVASCRIPT
// ===================================


// 1. WELCOME BUTTON

function showWelcome() {
    alert("Welcome to CampusConnect! Your campus, all in one place.");
}


// 2. COMPLAINT SUBMISSION

function submitComplaint() {

    let name = document.getElementById("studentName").value.trim();

    let complaint = document.getElementById("complaintText").value.trim();

    // Check empty fields

    if (name === "" || complaint === "") {
        alert("Please enter your name and complaint!");
        return;
    }

    // Get old complaints

    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    // Add new complaint

    let newComplaint = {
        name: name,
        complaint: complaint,
        date: new Date().toLocaleString()
    };

    complaints.push(newComplaint);

    // Save complaints

    localStorage.setItem("complaints", JSON.stringify(complaints));

    // Update display

    displayComplaints();

    // Clear input fields

    document.getElementById("studentName").value = "";

    document.getElementById("complaint").value = "";

    alert("Your complaint has been submitted successfully!");
}


// 3. DISPLAY COMPLAINTS

function displayComplaints() {

    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    // Update total complaints

    let total = document.getElementById("totalComplaints");

    if (total) {
        total.innerText = complaints.length;
    }

    // Get complaint list

    let list = document.getElementById("complaintList");

    if (!list) return;

    list.innerHTML = "";

    // Display every complaint

    complaints.forEach(function(item) {

        let box = document.createElement("div");

        box.className = "complaint-item";

        let heading = document.createElement("h3");
        heading.textContent = item.name;

        let description = document.createElement("p");
        description.textContent = item.complaint;

        let date = document.createElement("small");
        date.textContent = item.date;

        box.appendChild(heading);
        box.appendChild(description);
        box.appendChild(date);

        list.appendChild(box);

    });

}


// 4. CAMPUS EVENT REGISTRATION

function registerInterest() {

    let message = document.getElementById("eventMessage");

    if (!message) {

        message = document.createElement("p");

        message.id = "eventMessage";

        let button = document.querySelector("#events button");

        if (button) {
            button.insertAdjacentElement("afterend", message);
        }

    }

    if (message) {
        message.innerText = "Your interest has been registered successfully!";
    }

}


// 5. LOAD SAVED COMPLAINTS WHEN PAGE OPENS

document.addEventListener("DOMContentLoaded", function() {

    displayComplaints();

});


// ===================================
// END OF CAMPUS CONNECT JAVASCRIPT
// ===================================