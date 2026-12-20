import React, { useState } from 'react'
import { twMerge } from 'tailwind-merge'
export const CalButton = ({ children, className, onClick }) => {
  return (

    <button className={twMerge(
      `bg-gray-300 py-3 aspect-square text-lg font-semibold text-gray-800
       rounded-lg hover:brightness-95 shadow-lg cursor-pointer`, className)} onClick={onClick}>{children}</button>

  )
}



export const Calculator = () => {
  const [val, setVal] = useState('');
  const [preVal, setPreVal] = useState('');
  const [op, setOp] = useState('');

  function handleValue(i) {
    setVal((pre) => pre + i)
    // console.log('click');

  }
  function clearValue() {
    setVal(" ");
    setPreVal('')
    setOp('')
  }
  function percentage() {
    setVal(val / 100);
  }
  function squareRoot() {
    setVal((pre) => Math.sqrt(pre));
  }

  function handleOp(op) {
    setOp(op);
    setPreVal(val);
    setVal('')
  }
  function handleEqual() {
    if (op == '/') {
      setVal(parseFloat(preVal) / parseFloat(val));
      setPreVal('')
      setOp('')
    }
    else if (op === 'x') {
      setVal(parseFloat(preVal) * parseFloat(val))
      setPreVal('')
      setOp('')
    }
    else if (op === '-') {
      setVal(parseFloat(preVal) - parseFloat(val))
      setPreVal('')
      setOp('')
    }
    else if (op === '+') {
      setVal(parseFloat(preVal) + parseFloat(val))
      setPreVal('')
      setOp('')
    }
  }

  return (
    <div className='flex flex-col bg-cyan-950 justify-center items-center min-h-screen'>
      <div className='bg-white rounded-2xl p-3'>
        <div className='bg-gray-100 flex justify-end items-center mb-2 p-2 h-12 text-lg font-mono text-gray-800 gap-1.5 overflow-x-auto whitespace-nowrap'>
          {/* First Value */}
          {preVal && <span>{preVal}</span>}

          {/* Operator */}
          {op && <span className='text-orange-500 font-bold'>{op}</span>}

          {/* Current/Second Value */}
          <span>{val}</span>
        </div>
        <div className=' grid grid-cols-4 gap-5'>
          <CalButton className='bg-red-200' onClick={clearValue}>C</CalButton>
          <CalButton onClick={percentage}>%</CalButton>
          <CalButton onClick={squareRoot}>√</CalButton>
          <CalButton className='bg-orange-400' onClick={() => handleOp('/')}>÷</CalButton>
          <CalButton onClick={() => handleValue('1')}>1</CalButton>
          <CalButton onClick={() => handleValue('2')}>2</CalButton>
          <CalButton onClick={() => handleValue('3')}>3</CalButton>
          <CalButton className='bg-orange-400' onClick={() => handleOp('x')}>X</CalButton>
          <CalButton onClick={() => handleValue('4')}>4</CalButton>
          <CalButton onClick={() => handleValue('5')}>5</CalButton>
          <CalButton onClick={() => handleValue('6')}>6</CalButton>
          <CalButton className='bg-orange-400' onClick={() => handleOp('-')}>-</CalButton>
          <CalButton onClick={() => handleValue('7')}>7</CalButton>
          <CalButton onClick={() => handleValue('8')}>8</CalButton>
          <CalButton onClick={() => handleValue('9')}>9</CalButton>
          <CalButton className='bg-orange-400' onClick={() => handleOp('+')} >+</CalButton>
          <CalButton onClick={() => handleValue('0')}>0</CalButton>
          <CalButton onClick={() => handleValue('.')}>.</CalButton>
          <CalButton className="col-span-2 aspect-auto bg-green-700" onClick={handleEqual}>=</CalButton>
        </div>
      </div>
    </div>
  )
}
