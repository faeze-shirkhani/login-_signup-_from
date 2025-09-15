import { createUser, loginUser } from "./dataservices.js";
const registerForm = document.querySelector("#register-form");
const loginForm = document.querySelector("#login-form");


loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = {
    name: e.target.name.value,
    password: e.target.password.value,
  };
  console.log(formData);
  const { res, error } = await loginUser(formData);
  if (error) {
    alert(error.message);
    return;
  }
  if (res && res.error) {
    alert(res.error);
    return;
  }
  alert(`welcom back ${res.user.name}🥳`);
  loginForm.reset();
});

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = {
    name: e.target.name.value,
    email: e.target.email.value,
    password: e.target.password.value,
  };
  console.log(formData);
  const { res, error } = await createUser(formData);
  if (error) {
    alert(error.message);
    return;
  }
  if (res && res.error) {
    alert(res.error);
    return;
  }
  alert(`user ${res.name} registered succussfully`);
  registerForm.reset();
});
