import React, { useRef, useState } from 'react'
import { Button} from 'react-bootstrap';
// import User from './User'; 


function App() {
  const refo = useRef()
  const [data, setData] = useState([])
  const [showPrint, setPrint] = useState("")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [textColor, setTextColor] = useState("white")
  function showDatas() {
    setData([...data, showPrint,password,email])
    setTextColor("black")
  }
  function clearData() {
    // alert("Clear All data")
    refo.current.focus()
    setPrint("")
    setPassword("")
    setEmail("")
    // setData([])
  }
    function clearAllData() {
    alert("Clear All data")
    refo.current.focus()
    setPrint("")
    setPassword("")
    setEmail("")
    setData([])
 
  }
  return (
  <div className="mainContainer">
       <div className="box">
        <h2 >User Data</h2>

      <label htmlFor="name">Name :</label>
      <input type="text" id='name' style={{ color: textColor }} ref={refo} value={showPrint} placeholder='Enter name' onChange={(e) => { setPrint(e.target.value) }} /> <br /><br />

      <label htmlFor="password">Password :</label>
      <input type="password" id='password'  style={{ color: textColor }} ref={refo} value={password} placeholder='Enter password' onChange={(e) => { setPassword(e.target.value) }} /> <br /><br />

      <label htmlFor="email">Email :</label>
      <input type="email" id='email' style={{ color: textColor }} ref={refo} value={email} placeholder='Enter email' onChange={(e) => { setEmail(e.target.value) }} /> <br /><br />

<div className="btnGroup">
      <Button variant="outline-primary" onClick={showDatas}>Print</Button>
      <Button variant="outline-success" onClick={clearData}>Clear Inputs</Button>
      <Button variant="outline-success" onClick={clearAllData}>AllClear</Button>
</div>
   {
        data.map((item, index) =>
          <h2 key={index} style={{ color: textColor }}> <hr /> {index+1}.{item}</h2>
        // <User userData={item}/>
        )
      }
    </div>
    </div>
  )
}

export default App
