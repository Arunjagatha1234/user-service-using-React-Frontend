import UserRow from "../components/UserRow";
import { useState, useEffect } from "react";
import { deleteUser, getUsers, updateUser } from "../services/UserService";

function UsersPage() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await getUsers();
                console.log("res in UsersPage:", res);
                setUsers(res);
                setLoading(false);
            }
            catch (error) {
                console.log('Error fetching users:', error);
                setLoading(false);
            }

        };
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        await deleteUser(id);
        setUsers(users.filter(user => user.id !== id));
        alert('User deleted successfully!');
    }

    const handleUpdate = async (id, updatedUser) => {
        await updateUser(id, updatedUser);
        setUsers(users.map(user => user.id === id ? updatedUser : user));
        alert('User updated successfully!');
    }

    const filteredUsers = users.filter(user => user.name.toLowerCase().includes(search.toLowerCase()));

    if (loading) {
        return <h2>Loading......</h2>
    }

    if (users.length === 0) {
        return <h3>No Users Found</h3>
    }


    return (
        <>
            <h2>Users</h2>
            <input type="text" placeholder="Enter search" value={search} onChange={(e) => setSearch(e.target.value)} />
            {filteredUsers.map(user => (
                <UserRow key={user.id} user={user} onDelete={handleDelete} onUpdate={handleUpdate} />
            ))};
        </>

    );
}
export default UsersPage;
