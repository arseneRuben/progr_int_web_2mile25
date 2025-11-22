import React, { useState } from 'react'
import {Link} from "react-router-dom"
import validation from './validation/LoginValidation';

function Login() {

  const [errors, setErrors] = useState([]);
  
  const [values, setValues] = useState({
    email : '',
    password : ''
  })

  const handleSubmit=(e) => {
    e.preventDefault();
    setErrors(validation(values))
  }

  const handleInput= (e) => {
    setValues( prev => ({...prev, [e.target.name]:[e.target.value] }));
  }

  return (
    <div className="d-flex justify-content-center align-items-center bg-primary vh-100">
      <div className="bg-white p-3 rounded w-25">
        <h2> Sign-In</h2>
        <form action="" onSubmit={handleSubmit}>
          
            <div className='mb-3'>
                <label htmlFor='email'> Email</label>
                <input type="email" onChange={handleInput} placeholder='Enter email' className='form-control rounded-0' name='email'/>
                {errors.email && <span className='text-danger'>{errors.email}</span>}
            </div>
             <div className='mb-3'>
                <label htmlFor='password'> Password</label>
                <input type="password" onChange={handleInput} placeholder='Enter password' className='form-control rounded-0'  name='password'/>
                  {errors.password && <span className='text-danger'>{errors.password}</span>}

            </div>
            <button className='btn btn-success w-100' type='submit'><strong>Log in</strong></button>
            <p> You agree our terms and policies</p>
            <Link to="/signup" className='btn btn-default border w-100 bg-light text-decoration-none'> Sign up</Link>
        </form>
      </div>
    </div>
  )
}

export default Login
