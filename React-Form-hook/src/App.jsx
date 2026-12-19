import { useState } from 'react'
import { useForm } from "react-hook-form";

import './App.css'

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();
  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, d * 1000)
    })
  }
  const onSubmit = async (data) => {
    // await delay(4);
    // if(data.username === "harry"){
    //   if(data.password !== "As13579?"){
    //   setError("username",{message:"Your credientials are incorrect"});
    //   return
    //   }else{
    //     alert("you have logged in")
    //   }
    // }
    const res = await fetch('http://localhost:3000/signup',{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    const data1 = await res.json()
    console.log(data,data1)
    
    // console.log(data)


  }

  return (
    <>
    {isSubmitting && <div>Loading...</div>}
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <input type="text"  {...register("username", {
          required: "Email is required", minLength: {
            value: 3, message: "Username must have at least 3 characters"
          }, maxLength: { value: 8, message: "Username ust be 8 characters Long" }
        })} />
        {errors.username && <div className='red'>{errors.username.message}</div>}
        <input type="password" {...register("password", { required: "Password is required" ,pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,message:"Password must be 8 characters long and contains at least one Uppercase letetr one lowercase letter and one special character"}})} />
        {errors.password && <div className='red'>{errors.password.message}</div>}
        <input disabled={isSubmitting} type="submit" value="submit" />
      </form>
    </>
  )
}

export default App
