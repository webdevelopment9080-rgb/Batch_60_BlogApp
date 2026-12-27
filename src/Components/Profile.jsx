import { useContext } from "react";
import { UserContext } from "../Components/UserContext/UserContext.jsx";

function Profile() {

    const { user, setUser } = useContext(UserContext);


    return (
        <div>
            <h1>User Profile</h1>

            <h2>Name: {user.name}</h2>
            <h2>Age: {user.age}</h2>


            <button onClick={()=>{

setUser({

    name:"Updated Name",
    age: 22
    
})

            }}>Change User</button>
        </div>
    );

}

export default Profile;