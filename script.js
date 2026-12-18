// Get the enquiry form


const form = document.getElementById("enquiryForm");

// Run this function when the form is submitted
form.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();
    

    // Collect customer details
    const name = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const location = document.getElementById("customerLocation").value.trim();
    const length = document.getElementById("length").value;
    const height = document.getElementById("stoneHeight").value;
    const workType = document.getElementById("workType").value;

    // Prepare the WhatsApp enquiry message
    const message =
        `Hello Murugan Fencing Services!

Customer Name: ${name}
Mobile Number: ${mobile}
Location: ${location}
Fencing Length: ${length} feet
Stone Post Height: ${height}
Work Type: ${workType}

Please contact me regarding this fencing work.`;

    // Replace with your dad's WhatsApp number
    const phoneNumber = "919842675497";

    // Generate WhatsApp link
    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.location.href = whatsappURL;

});
