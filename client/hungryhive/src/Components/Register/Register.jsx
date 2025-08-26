import React, { useState } from 'react'
import './Register.css'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    const navigate = useNavigate();

    const [errors, setErrors] = useState({})
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async(event) => {
        event.preventDefault();

        const validationErrors = {}

        if(!formData.username.trim()) {
            validationErrors.username = "Username is required"
        }

        if(!formData.email.trim()) {
            validationErrors.email = "Email Id is required"
        } else if(!/\S+@\S+\.\S+/.test(formData.email)){
            validationErrors.email = "Enter a valid Email Id"
        }
        if(!formData.password.trim()) {
           validationErrors.password = "Password is required"
        } else if(formData.password.length < 6){
            validationErrors.password = "Password should be at least 6 characters"
        }
            
        if(formData.confirmPassword.trim() !== formData.password.trim()) {
            validationErrors.confirmPassword = "Password's doesn't match"
        }
            
        setErrors(validationErrors)

        if(Object.keys(validationErrors).length === 0) {
            alert("Form Submitted successfully")

            try{
                console.log(formData.username, formData.email, formData.password)
        
                const response = await fetch("http://54.183.118.189:5000/user/register",{
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                })

                const result = await response.json();
                navigate("/login")
            }
            catch (error) {
                console.error(error.message)
            } finally {
                setFormData({
                    username: '',
                    email: '',
                    password: '',
                    confirmPassword: ''
                })
            }
        }
    }

    return (
        <form name="register" className='form-container'>
            <div className='header'>
                <div className='text'>Register</div>
                <div className='underline'></div>
            </div>
            <div className='inputs'>
                <div className='input'>
                    <img src="" alt="" />
                    <input name="username" type="text" placeholder='Username' value={formData.username} onChange={handleInputChange} autoComplete='off' required/>
                </div>
                {errors.username && <span>{errors.username}</span>}
                <div className='input'>
                    <img src="" alt="" />
                    <input name="email" type="email" placeholder='Email Id' value={formData.email} onChange={handleInputChange} autoComplete='off' required/>
                </div>
                {errors.email && <span>{errors.email}</span>}
                <div className='input'>
                    <img src="" alt="" />
                    <input name="password" type="password" placeholder='Password' value={formData.password} onChange={handleInputChange}/>
                </div>
                {errors.password && <span>{errors.password}</span>}
                <div className='input'>
                    <img src="" alt="" />
                    <input name="confirmPassword" type="password" placeholder='Confirm Password' value={formData.confirmPassword} onChange={handleInputChange}/>
                </div>
                {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
            </div>
            <div className='submit-container'>
                <button type="submit" className="submit" name="register button" onClick={handleSubmit}>Register</button>
                <div >Already have an account ?  <a href='/login'>Login</a></div>
            </div>
        </form>
    )
}

export default Register