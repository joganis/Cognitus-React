import { useState } from 'react'
import './App.css'

function App() {
//typescript
  const [inputValue, setInputValue] = useState('')
  console.log("🚀 ~ App ~ inputValue:", inputValue)

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event);


    setInputValue(event.target.value)
  }


//html
  return (
    <>
      <label htmlFor='name'> Name: 
        <input style={{marginLeft: '8px', border: "3px solid red"}} id='name' autoComplete='on' type="text" onChange={handleInputChange} />
      </label>
    </>
  )
}

export default App