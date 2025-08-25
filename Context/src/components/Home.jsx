import React, { useState } from 'react'
import { useCustom } from '../Context/Context'

const Home = () => {

    let {userName, userAge, Count , increMent} = useCustom()

  return (
    <>
    <h1>home components</h1>

    <h2>the username is : {userName}  </h2>
    <h2>the count is :{Count}</h2>
    <button onClick={increMent}>click me</button>
    </>
  )
}

export default Home