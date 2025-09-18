import React from 'react'
import store from '../../app/store'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement } from './counterSlice'

const Counter = () => {

    const dispatch = useDispatch();
    const count = useSelector((state) => state.counter.count)

  return (
    <>
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Counter: {count}</h1>
            <button onClick={() => dispatch(increment())}>+</button>
            <button onClick={() => dispatch(decrement())}>-</button>
        </div>
          
    </>
  )
}

export default Counter