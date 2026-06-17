import { getAxiosInstance } from './config.service';

const axiosInstance = getAxiosInstance();

// Send a Letter
export const sendLetterFn = async (data: LetterLayout) => {
    const response = await axiosInstance.post("letter/send", data);
    return response.data;
}

// Resend OTP
export const resendOTPFn = async (jti: string) => {
    const response = await axiosInstance.post(`letter/resend/${jti}`);
    return response.data;
}

// Verify OTP
export const verifyOTPFn = async (data: { jti: string, code: string }) => {
    const response = await axiosInstance.post(`letter/verify`, data);
    return response.data;
}