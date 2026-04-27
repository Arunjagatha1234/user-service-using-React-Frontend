import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { postUser } from "../services/UserService";

function CreateUser() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await postUser({ name, email });
            alert('User created successfully!');
            setName('');
            setEmail('');

            navigate('/users');
        }
        catch (error) {
            console.log('Error creating user:', error);
        }
    };
    return (
        <>
            <h2>Create User</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
                <br /> <br />
                <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <br /> <br />
                <button type="submit">Create</button>
            </form>
        </>

    );
}
export default CreateUser;