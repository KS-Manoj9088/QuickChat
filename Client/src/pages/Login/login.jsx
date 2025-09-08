import React from 'react'
import {useState} from 'react'
import {Link} from 'react-router-dom'
import { loginUser } from '../../apicalls/auth'
import { Toaster, toast } from 'react-hot-toast'

const Login = () => {

  const [user, setUser] = useState({
    email  : "",
    password  : ""
  });

  const onFormSubmit = async(event)=>{
    event.preventDefault();
    let response = null;
    try {
      response = await loginUser(user);
      if(response.success){
        toast.success('User Logged in Succesfull!!');
        //console.log(response.token);
        //console.log(response.data.password);
        localStorage.setItem('token', response.token);

        window.location.href = '/';  //Navigate to Home Page
      }
      else{
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error);
    }
  }



  return (
    <>
      <div className="container">
        <div className="container-back-img"></div>
        <div className="container-back-color"></div>
        <div className="card">
        <div className="card_title">
            <h1>Login Here</h1>
        </div>
        <div className="form">
        <form onSubmit={onFormSubmit}>
            <input type="email" placeholder="Email" value={user.email}
            onChange={(e)=>{
              setUser({...user, email : e.target.value})
            }}/>
            <input type="password" placeholder="Password" value={user.password}
            onChange={(e)=>{
              setUser({...user, password : e.target.value})
            }}/>
            <button type='submit'>Login</button>
        </form>

        </div>
        <div className="card_terms"> 
            <span>Don't have an account yet?
                <Link to={"/signup"}>Signup Here</Link>
            </span>
        </div>
        </div>
    </div>
    </>
  )
}

export default Login
