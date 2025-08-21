import React, {useState}from 'react'

function FormValidation() {

    const [formData, setFormData] = useState ({
        firstName: "",
        lastName: "",
        userName: "",
        password: "",
    })


    const [errors, setErrors] = useState ({})


//   This is a function that runs whenever the user types in an input.
// e is the event — it contains info about which input changed and what the user typed.

    const handleChange = (e) => {
// name → the name attribute of the input (like "userName").
// value → the current text the user typed in that input.
     const {name, value} = e.target;
    //  setFormData updates your form state.
// {...formData} → keeps all the other fields the same.
// [name]: value → updates only the field that changed.
     setFormData({...formData, [name]: value})
    }



    const handleSubmit = (e) => {
        e.preventDefault();

    let validationErrors = {};
    if(!formData.userName) validationErrors.userName = "Username is required";
    if(!formData.password) validationErrors.password = "Password required";
    if(!formData.firstName) validationErrors.firstName = "First  required";
    if(!formData.lastName) validationErrors.lastName = "LastName is required";
    else if(formData.password.length < 6) validationErrors.password = "Password must be atleast 6 characters";


    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
        alert ("Login Successful");
        console.log("Form Data", formData);
    }
    };

  return (
        <form onSubmit={handleSubmit}>
            <div>
                <input type="text"
                name='userName'
                placeholder='Enter your username'
                value={formData.userName}
                onChange={handleChange}
                />
                <span style={{ color: "red" }}>{errors.userName}</span>
            </div>
            <div>
                <input type="text"
                   name='password'
                   placeholder='Enter the Password'
                   value={formData.password}
                   onChange={handleChange}
                />
                 {errors.password && <span style={{ color: "red" }}>{errors.password}</span>}
                 <button type='submit'>Login</button>
            </div>
            <div>
                <input type="text"
                   name='FirstName'
                   placeholder='Enter your Firstname'
                   value={FormData.firstName}
                   onChange={handleChange}
                />
                <span style={{ color: "red" }}>{errors.lastName}</span>

            </div>
             
        </form>
  )
}

export default FormValidation
