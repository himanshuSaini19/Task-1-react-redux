import React from 'react'
import { useDispatch } from 'react-redux'
import { setValue } from '../component/inputSlice';

const ComponentB = () => {
    const dispatch=useDispatch();
    const handleChange=(e)=>{
        dispatch(setValue(e.target.value));
    }
  return (
    <div>
      <h2>Component B</h2>
      <input type="text" onChange={handleChange} placeholder='enter text here'/>
    </div>
  )
}

export default ComponentB
