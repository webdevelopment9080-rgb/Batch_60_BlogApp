import React, { useState } from 'react'

function Form() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

    function submitHandler(e) {
            e.preventDefault()

            console.log("Submit Clicked", {
              name, 
              email,
              password
            })
    }

    function inputHandler(e) {
            console.log(e.target.value)
    }


  return (
    <div>
      <form action="#" onSubmit={submitHandler}>

        <input type="text" placeholder='Enter your name' onChange={(e)=>{ setName(e.target.value)}} />
        <h2>{name}</h2>
        <input type="email" placeholder='Enter your email' onChange={(e)=>{ setEmail(e.target.value)}} />
        <input type="password" placeholder='Enter your password' onChange={(e)=>{ setPassword(e.target.value)}} />

        <input type="submit" value={"Submit"}/>

      </form>
    </div>
  )
}

export default Form
