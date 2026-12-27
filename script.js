const form = document.querySelector("form");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password")
const username = usernameInput.value.trim();
const email = emailInput.value.trim();
const password = passwordInput.value.trim();




form.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log(usernameInput.value.trim());
    console.log(emailInput.value.trim());
    console.log(passwordInput.value.trim());

    console.log("فرم ارسال شد");
})
