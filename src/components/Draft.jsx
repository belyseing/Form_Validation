

import React, {useState} from 'react'

function FormSample() {

  
const [formData, setFormData] =useState ({
  username: "",
  password: "",
})

const [errors, setErrors] = useState ({})

const handleChange = (e) => {
  const {name, value} = e.target;
  setFormData({...formData, [name]: value})
}


const handleSubmit = (e) => {
  e.preventDefault();

  let ValidationError = {};
  if (!formData.username)  ValidationError.username = "Username required";
  else if (formData.username.includes("@")) ValidationError.username = "invalid username"
  if(!formData.password) ValidationError.password = "Password required";
  else if (formData.password.length < 6) ValidationError.password = "Password must have atleast 6 characters";


  setErrors(ValidationError)

if (Object.keys(ValidationError).length === 0){
  alert ("Login successful")
}
}


  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input type="text" 
        name='username'
        placeholder='Enter your username'
        onChange={handleChange}
        />
        <span style={{ color: "red" }}>{errors.username}</span>
      </div>
      <div>
        <input type="text" 
         name='password'
         placeholder='Enter your Password'
         onChange={handleChange}
        />
        <span style={{ color: "red" }}>{errors.password}</span>
      </div>
      <button type='submit'>Submit</button>
    </form>
  )
}

export default FormSample;


