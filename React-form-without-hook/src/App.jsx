import { useState } from 'react'
import './App.css'


function App() {
  const [formData, setFormData] = useState({});
  const [formError, setFormError] = useState({});



  function validateField(name, value) {
    // const {name,value} = e.target;
    if (value.trim() === "") {
      setFormError((prev) => ({ ...prev, [name]: `${name} is required` }))
      return false;
    }
    if (name === "username" && value.length < 3) {
      setFormError((prev) => ({ ...prev, [name]: ` ${name} must be 3 characters long` }));
      return false
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (name === "email" && !emailRegex.test(value.trim())) {
      setFormError((prev) => ({ ...prev, [name]: "Please enter a valid email" }));
      return false
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (name === "password" && !passwordRegex.test(value.trim())) {
      setFormError((prev) => ({ ...prev, [name]: "Please enter a valid email" }));
      return false
    }
    setFormError((prev) => ({
      ...prev,
      [name]: "",
    }));
    return true
  }
  function handleChange(e) {

    const { name, value } = e.target;
    validateField(name, value)

    setFormData((prev) => ({ ...prev, [name]: value }));

  }
  function handleSubmit(e) {
    e.preventDefault();
    const isFormValid = ["username", "email", "password"]
    .map((field) => validateField(field, formData[field] || ""))
    .every(Boolean);

  if (!isFormValid) return;
    console.log("submitted")
  }
  // console.log(formData)

  return (
    <>
      <form action="" method="post" onSubmit={handleSubmit}>
        <label htmlFor="username">Username:</label>
        <input type="text" name='username' id='username' onChange={handleChange} onBlur={e => validateField(e.target.name, e.target.value)} />
        <span id='usernameError'>{formError.username}</span>
        <label htmlFor="email">Email:</label>
        <input type="email" name="email" id="email" onChange={handleChange} onBlur={e => validateField(e.target.name, e.target.value)} />
        <span id='emailError'>{formError.email}</span>
        <label htmlFor="password">Password:</label>
        <input type="password" name='password' id='password' onChange={handleChange} onBlur={e => validateField(e.target.name, e.target.value)} />
        <span id='passwordError'>{formError.password}</span>
        <button type="submit" >Submit</button>
      </form>
    </>
  )
}

export default App
