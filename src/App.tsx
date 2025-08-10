import "./App.css"
import { useEffect, useRef, useState } from "react"
import axios from "axios"

const App = () => {
  
  const [quote, setQuote] = useState("")
  const id = useRef<number>(undefined)

  const fetchQuote = async () => {
    try {
      if (id.current) clearInterval(id.current)
      const data = await axios.get('https://api.quotable.io/random')
      setQuote(data.data.content)   
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    (
      fetchQuote
    )()
  }, [])

  useEffect(() => {
    id.current = setInterval(fetchQuote, 3000)

    return () => clearInterval(id.current)
  })

  return (
    <>  
      <button onClick={fetchQuote}>Refresh</button>
      <h1>{quote}</h1>
    </>
  )
}

export default App