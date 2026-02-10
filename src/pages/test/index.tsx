// import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'


const Test = () =>  {

  useEffect(() => {
    // alert('123456789')
  }, [])

  return (
    <div style={{ padding: '10px', color: '#fff', fontSize: '.3rem' }}>

      Test Page 123
    </div>
  )
}

export default Test

