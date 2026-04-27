import { useState } from "react";

function UserRow({ user, onDelete, onUpdate }) {

    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [btnLoading, setBtnLoading] = useState(false);

    const handleUpdateClick = async () => {
        setBtnLoading(true);
        await onUpdate(user.id, {id:user.id, name, email });
        setBtnLoading(false);
    }

    const handleDeleteClick = async () => {
    setBtnLoading(true);

    await onDelete(user.id);

    setBtnLoading(false);
  };

    return (
        <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>

            <input value={name} onChange={(e) => setName(e.target.value)} />

             <br /><br />

            <input value={email} onChange={(e) => setEmail(e.target.value)} />

            <br /><br />

            <button onClick={handleUpdateClick} disabled={btnLoading}>
                {btnLoading ? "Updating..." : "Update"}
            </button>



            <button onClick={handleDeleteClick} disabled={btnLoading}>
                {btnLoading ? "Deleting..." : "Delete"}
            </button>
        </div>

    );
}
export default UserRow;