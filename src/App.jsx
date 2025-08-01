import { useState } from 'react'
import CurrencyConvertor from './components/CurrencyConvertor'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <CurrencyConvertor />
     </div>
    </>
  )
}

export default App
