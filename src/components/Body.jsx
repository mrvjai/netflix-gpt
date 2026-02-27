import { validation } from "../../utils/validation";
import Header from "./Header";
import { useRef, useState } from "react";
const Body = ()=>{
    const [val,setVal]=useState(false);
    const [err,setErr] = useState(null)
    const email = useRef(null);
    const password = useRef(null);
    const handleClick=()=>{
        setVal(!val)
    }
    
    const handleValidation=()=>{
        const message = validation(email.current.value,password.current.value);
        setErr(message)
    }
return (
<div className="relative">
    <Header />
   
        <div>
        <img src = "https://assets.nflxext.com/ffe/siteui/vlv3/37372b0c-16ef-4614-9c66-f0464ffe4136/web/IN-en-20260216-TRIFECTA-perspective_74aa38a5-f527-417e-a604-a039567a350b_medium.jpg" alt="main" />
    </div>
    <div>
    <form onSubmit={(e)=>e.preventDefault()} className="max-w-3/12 bg-black/50 top-40 left-120  absolute">
        <h1 className="text-amber-50  m-4 py-4 mx-4 text-xl font-bold" onClick={handleClick}>{val ?"Sign up" : "Sign in"}</h1>
        {val&&<input className="bg-green-400 p-4 m-2 mx-12" type="text" placeholder="enter Full Name" />}
        <input ref ={email} className="bg-green-400 p-4 m-2 mx-12" type="text" placeholder="enter email" />
        <input ref = {password} className="bg-green-400 p-4 m-2 mx-12" type="text" placeholder="enter password" />
        <p className="text-red-700 m-2 mx-12" >{err}</p>
        <button className="bg-amber-700 p-2 m-2 mx-12" onClick={handleValidation}>submit</button>
        <p className="text-amber-50  m-4 py-4 mx-4 cursor-pointer" onClick={handleClick}>{val ?"Not Registered? Sign up?" : "please signin"}</p>
    </form>
    </div>
    </div>
    
)
}

export default Body;