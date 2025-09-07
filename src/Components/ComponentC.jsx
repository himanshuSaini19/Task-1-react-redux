import React from 'react'
import { useSelector } from 'react-redux'
const ComponentC = () => {
    const value=useSelector((state)=>state.input.value);
  return (
    <div>
      <h2>Component C</h2>
      <p><b><i>Value from redux store</i></b>:{value}</p>
    </div>
  )
}

export default ComponentC
