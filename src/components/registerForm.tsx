
import { useState } from "react";
interface User {
    email : string ,
    password : string
}
const RegisterForm = () => {
        const [user , setUser] = useState<User>({
            email : "",
            password :""
        })

        console.log(user)

       async function handleSubmit(e : React.SubmitEvent<HTMLFormElement>){
            e.preventDefault()
            console.log(user)
            try{
                const response = await fetch("http://localhost:3000/api/register",{
                                method :"POST",
                                headers :{
                                    "Content-Type" : "application/json"
                                },
                                body: JSON.stringify(user)
                            })

                            const result = await response.json()
                            
                            if(!response.ok){
                                throw new Error (result.message || "Login Failed")
                            }
                            console.log(result)


            }catch(e){
                console.error(e)
            }
            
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
            <h1 className="items-center justify-center m-auto">Registration form</h1>
            <div>
                <label htmlFor="">
                    email:
                    <input className="border-2 rounded-2xl " type="email" name="email" value={user?.email} onChange={handleChange} />
                </label>
            
            </div>
            <div>
                <label htmlFor="">
                    password: 
                    <input className="border-2 rounded-2xl" type="password" name="password" value={user?.password} onChange={handleChange}/>
                </label>
                
            </div>
            
            
         <button className="w-1/2 text-white bg-gray-700 rounded-3xl justify-center items-center m-auto cursor-pointer">Register</button>
        </form>
        </div>
     
    );
}

export default RegisterForm;
