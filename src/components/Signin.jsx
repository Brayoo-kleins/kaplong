import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';


const Signin = () => {

  // Declaring state variables
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")

  // Status messages
  const[error,setError] = useState("")
  const[success,setSuccess] = useState("")
  const[loading,setLoading] = useState("")

  // navigation
  const navigate = useNavigate()

  // function to signin
  const handleSignin = async(e) =>{
    e.preventDefault()
    setLoading("Please wait...")
    try {
      // retreaving user details
      const formData = new FormData();
      formData.append("email",email)
      formData.append("password",password)

      // Adding base url
      const response = await axios.post("https://wayneoryx.alwaysdata.net/api/signin",formData);
      if(response.data.user){
        setSuccess(response.data.message)
        setLoading("")
        localStorage.setItem("user",JSON.stringify(response.data.user))
        navigate("/")
      }else{
        setError(response.data.message)
        setLoading("")
      }
    } catch (error) {
      setError(error.message)

    }
  }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4'>
        <h3><b>Signin</b></h3>

        {/* Binding */}
        {error}<br/>
        {success}<br/>
        {loading}<br/>

        <form action="" onSubmit={handleSignin}>
          <input type="email" placeholder='Enter Email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br />
          <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br />
           <input type="submit" value="Signin" className='btn btn-dark w-100'/><br />

           <Link to='Signup'>Dont have an account? Signup</Link>
        </form>
      </div>
    </div>
  )
}

export default Signin