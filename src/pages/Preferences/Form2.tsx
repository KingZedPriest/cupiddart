import { useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "iconsax-reactjs";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { useEffect, useState } from "react";
import { toast } from "react-fox-toast";

import CloseBtn from "@/components/CloseBtn";
import { InputOTP, InputOTPSlot } from "@/components/ui/input-otp";
import { getEmailToken, setEmailTokens } from "@/lib/token";
import { Route } from "@/routes/preferences";
import { useResendOTP, useVerifyOTP } from "@/services/mutations.service";
import { useEditorStore } from "@/stores/editor.store";
import Success from "./Success";

const buttonBaseClass =
    "flex items-center gap-x-2 px-4 py-2.5 border border-[#E8E8E8] rounded-4xl duration-200 cursor-pointer";

const Form2 = () => {

    const router = useRouter();
    const [value, setValue] = useState("");
    const [timer, setTimer] = useState<number>(180);
    const navigate = useNavigate({ from: Route.fullPath });
    const [canResend, setCanResend] = useState<boolean>(false);
    const [isSuccess, setIsSuccess] = useState<boolean>(false);

    const { preferences } = useEditorStore((s) => s.layout);

    useEffect(() => {
        if (timer <= 0) {
            setCanResend(true);
            return;
        }
        const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
        return () => clearInterval(interval);
    }, [timer]);

    // Functions
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    };

    const goBack = (page: number) => {
        navigate({
            search: (prev) => ({
                ...prev,
                page,
            }),
        });
    };

    const resend = useResendOTP()
    const resendOTP = () => {

        const token = getEmailToken();
        if (!token) {
            toast.error("Token not found. Please resend the letter to receive a new token.");
            return goBack(2);
        }

        resend.mutate(token, {
            onSuccess: (response) => {
                toast.success(response.message || "OTP sent again. Use the latest code to verify.");
                setEmailTokens(response.jti);
            },
            // biome-ignore lint/suspicious/noExplicitAny: <>
            onError: (error: any) => {
                const message = error?.response?.data?.message || "OTP resend failed. Please check your network and try again.";
                toast.error(message);
            },
        });
    }

    const verify = useVerifyOTP();
    const verifyOTP = () => {

        const token = getEmailToken();
        if (!token) {
            toast.error("Token not found. Please resend the letter to receive a new token.");
            return goBack(2);
        }

        const payload = { jti: token, code: value };

        verify.mutate(payload, {
            onSuccess: (response) => {
                toast.success(response.message || "OTP verified — verification complete.");
                setIsSuccess(true);
            },
            // biome-ignore lint/suspicious/noExplicitAny: <>
            onError: (error: any) => {
                const message = error?.response?.data?.message || "Invalid OTP. Enter the correct code or request a new one.";
                toast.error(message);
            },
        });
    }

    return (
        <>
            {isSuccess ? (
                <Success />
            ) : (
                <main className="relative bg-white p-8 md:p-10 xl:p-12 rounded-4xl w-full max-w-136.5 max-h-174">

                    <CloseBtn onClose={() => router.history.back()} title="Cancel" />

                    <img src="/verify.svg" alt="Envelope" />

                    <div className="mt-8">
                        <h1 className="font-bold text-black text-lg md:text-xl xl:text-2xl">Verify it’s you</h1>
                        <p className="font-medium text-[11px] text-muted-foreground md:text-xs xl:text-sm">we sent a 6-digit code to <span className="font-semibold text-foreground">{preferences.email}</span></p>
                    </div>
                    <div className="my-10">
                        <InputOTP maxLength={6} value={value} onChange={(value) => setValue(value)} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
                            <InputOTPSlot className="border-black/8" index={0} />
                            <InputOTPSlot className="border-black/8" index={1} />
                            <InputOTPSlot className="border-black/8" index={2} />
                            <InputOTPSlot className="border-black/8" index={3} />
                            <InputOTPSlot className="border-black/8" index={4} />
                            <InputOTPSlot className="border-black/8 rounded-r-xl" index={5} />
                        </InputOTP>
                    </div>
                    <div className="flex gap-x-2 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                        Didn’t receive the code?
                        <button type="button" onClick={resendOTP} disabled={timer > 0 || canResend === false} className="outline-0 focus:ring-0 font-semibold text-destructive hover:text-primary duration-200 cursor-pointer">
                            {canResend ? "Resend" : `You can resend in ${formatTime(timer)}`}
                        </button>
                    </div>
                    <div className="flex justify-between mt-14 mb-4 md:mb-0 font-semibold text-[11px] md:text-xs xl:text-sm">
                        <button type="button" onClick={() => goBack(2)} className={`${buttonBaseClass} hover:border-destructive hover:text-destructive`}>
                            <ArrowLeft className="size-4" />
                            Back
                        </button>
                        <button onClick={verifyOTP} type="button" className="flex items-center gap-x-2 bg-destructive hover:bg-inherit px-4 py-2.5 hover:border hover:border-destructive rounded-4xl text-white hover:text-destructive duration-200 cursor-pointer">
                            Verify and Send
                            <ArrowRight className="size-4" />
                        </button>
                    </div>
                </main>
            )}
        </>

    );
}

export default Form2;