import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const navigate = useNavigate();

    const [errors, setErrors] = useState({})
    const [errorMessage, setErrorMessage] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
            
        setErrors(validationErrors)

        if(Object.keys(validationErrors).length === 0) {
            try{
                const response = await fetch("http://54.183.118.189:5000/auth/login",{
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                })

                const result = await response.json();
                var userId = result.userMongoid;
                if (response.status === 200) {
                    // Save the JWT token in localStorage
                    localStorage.setItem('token', result.token);
                    localStorage.setItem('role', result.role);
                    localStorage.setItem('username', result.username);
                    localStorage.setItem('email', result.email);
                    localStorage.setItem('userId', result.userMongoid);
                    
                    // Navigate based on the role
                    switch (result.role) {
                      case 'customer':
                        console.log('in home switch');
                        navigate('/home', { state: { userId: userId } });
                        break;
                      case 'owner':
                        navigate('/businessOwner/restaurants');
                        break;
                      case 'admin':
                        navigate('/admin');
                        break;
                      default:
                        setErrorMessage('Unknown role received from the server.');
                    }
                } else {
                    // Handle error message
                    setErrorMessage(result.message || 'Login failed. Please try again.');
                }
                // localStorage.setItem("token", result.token);
                // console.log(result);
                // navigate("/home")
            }
            catch (error) {
                setErrorMessage('An error occurred. Please try again later.');
            } 
            // finally {
            //     setFormData({
            //         email: '',
            //         password: ''
            //     })
            // }
        }
    }

    return (
        <form name="login" className='form-container'>
            <div className='header'>
                <div className='text'>Login</div>
                <div className='underline'></div>
            </div>
            <div className='inputs'>
                {errorMessage && <span style={{ textAlign: 'center' }}>{errorMessage}</span>}
                <div className='input'>
                    <img src="" alt="" />
                    <input name="email" type="email" placeholder='Email Id' value={formData.email} onChange={handleInputChange} autoComplete='off' required/>
                </div>
                {errors.email && <span>{errors.email}</span>}
                <div className='input'>
                    <img src="" alt="" />
                    <input name="password" type="password" placeholder='Password' value={formData.password} onChange={handleInputChange} required/>
                </div>
                {errors.password && <span>{errors.password}</span>}
            </div>
            <div className='submit-container'>
                <button type="submit" className="submit" name="login button" onClick={handleSubmit}>Login</button>
                <div >Don't have an account ?  <a href='/'>Register</a></div>
            </div>
        </form>
    )
}

export default Login;