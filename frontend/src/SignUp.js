import React, { useState } from 'react'
import {Link, useNavigate} from "react-router-dom"
import validation from './validation/SignUpValidation';
import axios from "axios";

function SignUp() {
  const [errors, setErrors] = useState([]);
    
    const [values, setValues] = useState({
      name : '',
      email : '',
      password : ''
    })
    const navigate = useNavigate();
    
    const handleSubmit=(e) => {
      e.preventDefault();
      setErrors(validation(values));
      if(errors.name === "" && errors.email==="" && errors.password===""){
        axios.post("http://localhost:8081/signup", values)
        .then(navigate('/'))
        .catch(err => console.log(err));
      }
    }
  
    const handleInput= (e) => {
      setValues( prev => ({...prev, [e.target.name]:[e.target.value] }));
    }

    

  return (
     <div className="d-flex justify-content-center align-items-center bg-primary vh-100">
        
      <div className="bg-white p-3 rounded w-25">
        <h2> Sign-Up</h2>
        <form action="" onSubmit={handleSubmit}>
               <div className='mb-3'>
                <label htmlFor='name'> Name</label>
                <input type="text" placeholder='Enter fullname' className='form-control rounded-0' name="name" onChange={handleInput}/>
                                {errors.name && <span className='text-danger'>{errors.name}</span>}

            </div>
            <div className='mb-3'>
                <label htmlFor='email'> Email</label>
                <input type="email" placeholder='Enter email' className='form-control rounded-0' name="email" onChange={handleInput}/>
                                {errors.email && <span className='text-danger'>{errors.email}</span>}

            </div>
             <div className='mb-3'>
                <label htmlFor='password'> Password</label>
                <input type="password" placeholder='Enter password' className='form-control rounded-0' name="password" onChange={handleInput}/>
                                {errors.password && <span className='text-danger'>{errors.password}</span>}

            </div>
            <button  type="submit" className='btn btn-success w-100'><strong>Log in</strong></button>
            <p> You agree our terms and policies</p>
            <Link to="/signin" className='btn btn-default border w-100 bg-light text-decoration-none'> Sign in</Link>
        </form>
      </div>
    </div>
  )
}

export default SignUp
