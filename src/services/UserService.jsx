import axios from 'axios';

const BASE_URL = 'http://localhost:8080/users';

export const getUsers = async () => {
    const response = await axios.get(BASE_URL);
    console.log("API response:", response);       
    console.log("API response.data:", response.data); 
    return response.data; 
}

export const postUser = async (user) => {
    const response = await axios.post(BASE_URL, user);
    return response.data;
}

export const deleteUser = async (id) => {
    await axios.delete(`${BASE_URL}/${id}`);
}

export const updateUser = async (id, user) => {
    const response = await axios.put(`${BASE_URL}/${id}`, user);
    return response.data;
}