// Show description
const regex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

//Event handler

document.getElementById("verify-button").addEventListener("click", function () {
  let email = document.getElementById("verify-email").value.trim();

  if (regex.test(email)) {
    document.querySelector(".description-form").style.display = "none";
    document.querySelector(".description-info").style.display = "block";
    document.querySelector(".description-contact-icon").style.display = "flex";
  } else {
    if (email) {
      alert("Invalid email!");
    } else {
      alert("Please provide a valid email!");
    }
  }
});

//Show information
document.querySelectorAll(".information-display-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    //Hiện phần nội dung
    const container = btn.closest(".information-item");
    const content = container.querySelector(".tbl");
    content.classList.toggle("hide");

    //Thay đổi nội dung của btn
    if (content.classList.contains("hide")) {
      btn.textContent = "🔻View more";
    } else {
      btn.textContent = "🔺View less";
    }
  });
});
