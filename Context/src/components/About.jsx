import React from 'react'
import { useCustom } from '../Context/Context'

const About = () => {

  let {userName,userAge,phone, Count , decreMent} =  useCustom()
  return (
    <>
    <h1>About Components</h1>

    <h2>the username is: {userName}</h2>
    <h2>the userage is: {userAge}</h2>
    <h3>the phone number is :{phone}</h3>
    <h1>the count is : {Count}</h1>
    <button onClick={decreMent}>click me </button>
   </>
  )
}

export default About