import { createContext , useContext ,useState, type ReactNode } from "react";

type User = {
    email :string ,
    password : string
}
type AuthContextType= {
    user : User | null ,
    isAuthenticated : boolean ,
    login : (user : User)=> void ,
    logout : ()=> void 
}
type AuthProviderProps ={
    children : ReactNode
}
const AuthContext = createContext<AuthContextType | null>(null)

const AuthProvider = ({children }: AuthProviderProps) =>{
    const [user , setUser] = useState<User | null >(null)

    const isAuthenticated = user !== null

    const login = (user : User) =>{
            setUser(user)
    }

    const logout = () =>{
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{
            user ,
            isAuthenticated ,
            login,
            logout
        }}>
        {children}
        </AuthContext.Provider >
    )

}