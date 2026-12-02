const form = document.getElementById("idForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get student details
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const enrollment = document.getElementById("enrollment").value;
    const college = document.getElementById("college").value;
    const university = document.getElementById("university").value;
    const course = document.getElementById("course").value;
    const branch = document.getElementById("branch").value;
    const session = document.getElementById("session").value;
    const blood = document.getElementById("blood").value;
    const phone = document.getElementById("phone").value;

    // Update ID card
    document.getElementById("cardName").textContent = name;
    document.getElementById("cardRoll").textContent = roll;
    document.getElementById("cardEnrollment").textContent = enrollment || "N/A";
    document.getElementById("cardCollege").textContent = college;
    document.getElementById("cardUniversity").textContent = university || "University";
    document.getElementById("cardCourse").textContent = course;
    document.getElementById("cardBranch").textContent = branch || "N/A";
    document.getElementById("cardSession").textContent = session || "N/A";
    document.getElementById("cardBlood").textContent = blood || "N/A";
    document.getElementById("cardPhone").textContent = phone || "N/A";

    alert("Student ID Card Generated Successfully!");
});

// Upload student photo
document.getElementById("photo").addEventListener("change", function() {

    const file = this.files[0];

    if (file) {
        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(e) {
            document.getElementById("cardPhoto").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});

// Download ID card as PNG
document.getElementById("downloadBtn").addEventListener("click", function() {

    const card = document.getElementById("idCard");

    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";

    script.onload = function() {
        html2canvas(card, {
            scale: 3,
            useCORS: true,
            backgroundColor: "#ffffff"
        }).then(function(canvas) {

            const link = document.createElement("a");
            link.download = "College-ID-Card.png";
            link.href = canvas.toDataURL("image/png");
            link.click();

        });
    };

    script.onerror = function() {
        alert("Download library could not load. Check your internet connection.");
    };

    document.body.appendChild(script);
});