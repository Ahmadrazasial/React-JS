import { useState } from 'react'
import { useForm } from "react-hook-form";

import './App.css'

function App() {
  const {
    register,
    handleSubmit,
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
    await delay(4)
    console.log(data)
  }

  return (
    <>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <input type="text"  {...register("username", {
          required: "Email is required", minLength: {
            value: 3, message: "Username must have at least 3 characters"
          }, maxLength: { value: 8, message: "Username ust be 8 characters Long" }
        })} />
        {errors.username && <div className='red'>{errors.username.message}</div>}
        <input type="password" {...register("password", { required: "Password is required" })} />
        {errors.password && <div className='red'>{errors.password.message}</div>}
        <input disabled={isSubmitting} type="submit" value="submit" />
      </form>
    </>
  )
}

export default App
