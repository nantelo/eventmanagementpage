const form = document.getElementById("valid");
const signout=document.querySelector('.check');

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (form.checkValidity()) {
    const firstname = document.querySelector(".first_name").value;
    const lastname = document.querySelector(".last_name").value;
    const username = document.querySelector(".user_name").value;
    const city = document.querySelector(".city").value;
    const state = document.querySelector(".state").value;
    const zipcode = document.querySelector(".postal_code").value;

    // Send data to backend
    const response = await fetch("http://localhost:3000/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstname, lastname, username, city, state, zipcode })
    });

    const data = await response.json();
    alert(data.message);
     
    // Redirect on success
    if (data.message === "submitted successfully!") {
      window.location.href = "index.html";
     
    }

    
  } else {
    form.reportValidity();
  }
   
});

