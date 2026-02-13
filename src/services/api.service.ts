//Configs and Types
import { axiosUnauthInstance, getAxiosAuthInstance } from './config.service';

const axiosUser = getAxiosAuthInstance();
const axiosAdmin = getAxiosAuthInstance('admin');


// Send a User
// export const createUserFn = async (data: UserCreation) => {
//     const response = await axiosUnauthInstance.post("users/create", data);
//     return response.data;
// }