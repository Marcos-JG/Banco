import { axiosAccount } from "./api";

export const getFields = () => {
    return axiosAccount.get("/account/get");
}


export const register = async (data) => {
    return await axiosAccount.post("/account/create", data)
}
