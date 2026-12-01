
import { useState } from "react";
interface User {
    email : string ,
    password : string
}
const LoginForm = () => {
        const [user , setUser] = useState<User>({
            email : "",
            password :""
        })

        function handleSubmit(e : React.SubmitEvent<HTMLFormElement>){
            e.preventDefault()
        }

        function handleChange(e :React.ChangeEvent<HTMLInputElement>){
                const {name , value} = e.target
               
                setUser((prev)=>({
                    ...prev , [name] : value
                }))
        }
    return (

        <div className="flex  justify-center items-center min-h-screen  bg-gray-400 w-1/2  m-auto    " >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" >
            <h1 className="items-center justify-center m-auto">Login form</h1>
            <div>
                <label htmlFor="">
                    email:
                    <input className="border-2 rounded-2xl " type="email" name="email" value={user?.email} onChange={handleChange} />
                </label>
            
            </div>
            <div>
                <label htmlFor="">
                    password: 
                    <input className="border-2 rounded-2xl" type="password" name="passowrd" value={user?.password} onChange={handleChange}/>
                </label>
                
            </div>
            
            
         <button className="w-1/2 text-white bg-gray-700 rounded-3xl justify-center items-center m-auto cursor-pointer">Login</button>
        </form>
        </div>
     
    );
}

export default LoginForm;
