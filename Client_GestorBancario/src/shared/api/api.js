import axios from "axios";


const axiosAccount = axios.create({
    baseURL: import.meta.env.VITE_ACCOUNT_URL,
    timeout: 8000,
    headers: {
        "Content-Type": "application/json"
    }
});

export { axiosAccount };