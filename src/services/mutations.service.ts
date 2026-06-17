import { useMutation } from "@tanstack/react-query";

// API
import { resendOTPFn, sendLetterFn, verifyOTPFn } from "./api.service";

// Send Letter
export function useSendLetter() {

    return useMutation({
        mutationFn: (data: LetterLayout) => sendLetterFn(data),
        onError: (error) => {
            console.error("Letter Sending Attempt Failed:", error);
        },
    });
}

// Resend OTP
export function useResendOTP() {

    return useMutation({
        mutationFn: (jti: string) => resendOTPFn(jti),
        onError: (error) => {
            console.error("Resending OTP Failed:", error);
        },
    });
}

// Verify OTP
export function useVerifyOTP() {

    return useMutation({
        mutationFn: (data: { jti: string, code: string }) => verifyOTPFn(data),
        onError: (error) => {
            console.error("OTP Verification Failed:", error);
        },
    })
}