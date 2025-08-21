import React, {useRef, useState} from 'react'

function DraftUseref() {
    const [errors, setErrors] = useState ({});

    const firstNameRef = useRef();
    const lastNameRef = useRef();
    const nickNameRef = useRef();
    const emailRef = useRef();


    const handleSubmit = (e) => {
        e.preventDefault ();

        const ValidationErrors = {};
    const firstName = firstNameRef.current.value;
    const lastName = lastNameRef.current.value;
    const nickName = nickNameRef.current.value;
    const email = emailRef.current.value


    if (!firstName) {
        ValidationErrors.firstName = "firstName required"
    }

    if (!lastName) {
        ValidationErrors.lastName =" Lastname required"
    }
    if (!email){
        ValidationErrors.email = "email required"
    }
    else if(!email.includes("@")) {
        ValidationErrors.email = "invalid email"
    }
    
    setErrors (ValidationErrors);

    if (Object.keys(ValidationErrors).length === 0){
         alert("Form submitted successfully!");
    }
};





  return (
    <div>
        <form onSubmit={handleSubmit}>
       {/* firstName */}
            <input  ref={firstNameRef}
            type="text"
            placeholder='firstname'
 
            />
            <p style={{ color: "red" }}>{errors.firstName}</p>

            {/* lastname */}
             <input  ref={lastNameRef}
            type="text"
            placeholder='lastname'
 
            />
            <p style={{ color: "red" }}>{errors.lastName}</p>
            {/* nickName */}
             <input  ref={nickNameRef}
            type="text"
            placeholder='nickname'
 
            />
            <p style={{ color: "red" }}>{errors.nickName}</p>

            {/* email */}
             <input  ref={emailRef}
            type="text"
            placeholder='email'
 
            />
            <p style={{ color: "red" }}>{errors.email}</p>
            <button type='submit'>submit</button>

        </form>
      
    </div>
  )

};

export default DraftUseref;
