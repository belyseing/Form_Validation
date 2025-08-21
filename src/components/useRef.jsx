import React, {useRef, useState} from 'react'

function FormValidationRef() {
  const [errors, setErrors] = useState ({});


// The Ref attribute connects the useRef variable to the actual input element in the DOM.
    //  Think of it like a sticky note attached to the input.
   // React will let you access the input later using this reference.
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();


  const handleSubmit = (e) => {
    e.preventDefault();
    
     const validationErrors = {};


// .current gives you the actual input element.
// .value gives you the text that the user typed in that input.
// So this line reads the input value at the moment you need it (usually when submitting the form).
     const name = nameRef.current.value;
     const email = emailRef.current.value;
     const password = passwordRef.current.value;


     if (!name) {
      validationErrors.name = "name is required"
     }


     if (!email) {
      validationErrors.email = "email is required"
     }
  
     else if (!email.includes("@")){
      validationErrors.email =" invalid email";
     } 


     if (!password) {
      validationErrors.password =" password required";
     }
     else if (password.length < 6) 
       {validationErrors.password ="password must have 6 characters";
  }

  setErrors(validationErrors);


    if (Object.keys(validationErrors).length === 0) {
      alert("Form submitted successfully!");
      // console.log({ name, email, password });
    }
  };
  

  return (
    <div>
      <h2>Fill this Form</h2>
      <form onSubmit={handleSubmit}>

       {/* name */}
        <input
         ref={nameRef} 
         type='text'
         placeholder='Enter your name' 
        />
        <p style={{ color: "red" }}>{errors.name}</p>
  
    {/* email */}
       <input 
       ref={emailRef} 
        type="text"
         placeholder='Enter your Email' 
         />
      <p style={{ color: "red" }}>{errors.email}</p>

       {/* password */}
      <input
       ref={passwordRef} 
      type="text" 
      placeholder='Enter your Password' 
      />
       <p style={{ color: "red" }}>{errors.password}</p>

       <button type='submit'>submit</button>
      </form>
    </div>
  )
}

export  default FormValidationRef;
