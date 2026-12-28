import { useNavigate } from "@tanstack/react-router";
import {
	ArrowLeft,
	Call,
	InfoCircle,
	Send2,
	Sms,
	TickCircle,
	Trash,
} from "iconsax-reactjs";
import parsePhoneNumberFromString from "libphonenumber-js/max";
import { Loader } from "lucide-react";
import { toast } from "react-fox-toast";

import CloseBtn from "@/components/CloseBtn";
import { getEmailToken, setEmailTokens } from "@/lib/token";
import { Route } from "@/routes/preferences";
import { useSendLetter } from "@/services/mutations.service";
import { useEditorStore } from "@/stores/editor.store";

const inputClass =
	"p-2.5 border border-black/8 focus:border-destructive rounded-2xl outline-0 w-full placeholder:font-medium placeholder:text-[#B0B5B5] placeholder:text-[11px] md:placeholder:text-xs xl:placeholder:text-sm";

const inputErrorClass =
	"border-destructive/60 focus:border-destructive bg-destructive/[0.02]";

const buttonBaseClass =
	"flex items-center gap-x-2 px-4 py-2.5 border border-[#E8E8E8] rounded-4xl duration-200 cursor-pointer";

const MAX_HINT = 200;
const MAX_NAME = 100;
const MAX_SMS_PRICE = 300;
const MAX_SMS_PRICE_USD = "0.20";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+[1-9]\d{1,14}$/;

interface InputFieldProps {
	id: string;
	label: string;
	value: string;
	type?: string;
	placeholder: string;
	optional?: boolean;
	infoText?: string;
	errorText?: string;
	maxLength?: number;
	onChange: (value: string) => void;
}

const InputField = ({
	id,
	label,
	value,
	type = "text",
	placeholder,
	optional,
	infoText,
	errorText,
	maxLength,
	onChange,
}: InputFieldProps) => (
	<div className="space-y-1">
		<label
			htmlFor={id}
			className="block font-bold text-[11px] text-black md:text-xs cursor-pointer"
		>
			{label}
			{optional && <span className="text-foreground/30"> (Optional)</span>}
		</label>

		<input
			id={id}
			name={id}
			type={type}
			value={value}
			placeholder={placeholder}
			aria-invalid={Boolean(errorText)}
			onChange={(e) => onChange(e.target.value)}
			className={`${inputClass} ${errorText ? inputErrorClass : ""}`}
			maxLength={maxLength}
		/>

		{errorText ? (
			<div role="alert" className="flex items-center gap-x-1 text-destructive">
				<InfoCircle
					className="size-3 shrink-0 md:size-3.5 xl:size-4"
					variant="Bold"
				/>
				<p className="font-medium text-[8px] md:text-[9px] xl:text-[10px]">
					{errorText}
				</p>
			</div>
		) : (
			infoText && (
				<div className="flex items-center gap-x-1 text-foreground/40">
					<InfoCircle
						className="size-3 shrink-0 md:size-3.5 xl:size-4"
						variant="Bold"
					/>
					<p className="font-medium text-[8px] md:text-[9px] xl:text-[10px]">
						{infoText}
					</p>
				</div>
			)
		)}
	</div>
);

// Normalise Phone
const normalizePhone = (value: string): string | null => {
	const input = value.trim();

	if (!input || !input.startsWith("+")) return null;

	const phone = parsePhoneNumberFromString(input);

	if (!phone?.isValid()) return null;

	return phone.number;
};

// Get Phone Error
const getPhoneError = (value: string): string | undefined => {
	const trimmed = value.trim();
	if (!trimmed) return undefined;

	if (!trimmed.startsWith("+")) {
		return "Phone number must start with + and a country code (e.g. +1...).";
	}

	const normalized = normalizePhone(trimmed);
	if (!normalized || !PHONE_REGEX.test(normalized)) {
		return "Please enter a valid international phone number.";
	}

	return undefined;
};

// Get Email Error
const getEmailError = (value: string): string | undefined => {
	const trimmed = value.trim();
	if (!trimmed) return undefined;

	if (!EMAIL_REGEX.test(trimmed)) {
		return "Please enter a valid email address.";
	}

	return undefined;
};

const Form1 = () => {
	const navigate = useNavigate({ from: Route.fullPath });
	const { layout, updatePreference } = useEditorStore();

	const preferences = layout.preferences;

	const {
		deliveryChannel,
		recipientEmail = "",
		recipientPhone = "",
		name,
		hint = "",
		email,
	} = preferences;

	const isEmail = deliveryChannel === "email";
	const newLetter = useSendLetter();

	const deliveryOptions = [
		{
			value: "email",
			title: "Email",
			description: "Deliver to their inbox",
			price: "Free",
			icon: Sms,
		},
		{
			value: "sms",
			title: "SMS",
			description: "Deliver to their phone",
			price: `Up to ₦${MAX_SMS_PRICE}`,
			icon: Call,
		},
	] as const;

	const clear = () => {
		updatePreference({
			deliveryChannel: "email",
			recipientEmail: "",
			recipientPhone: "",
			name: "",
			hint: "",
			email: "",
		});

		toast.info("Form Cleared");
	};

	const goBack = (page: number) => {
		navigate({
			search: (prev) => ({
				...prev,
				page,
			}),
		});
	};

	const setPage = (page: number) => {
		const token = getEmailToken();

		if (!token) {
			return toast.error(
				"Sent successfully, token not received. Retry or contact support.",
			);
		}

		navigate({
			search: (prev) => ({
				...prev,
				page,
			}),
		});
	};

	const normalizedPhone = !isEmail ? normalizePhone(recipientPhone) : null;

	const recipientEmailError = isEmail
		? getEmailError(recipientEmail)
		: undefined;
	const recipientPhoneError = !isEmail
		? getPhoneError(recipientPhone)
		: undefined;
	const senderEmailError = getEmailError(email);

	const hasValidRecipient = isEmail
		? EMAIL_REGEX.test(recipientEmail.trim())
		: Boolean(normalizedPhone && PHONE_REGEX.test(normalizedPhone));

	const canSend =
		hasValidRecipient &&
		EMAIL_REGEX.test(email.trim()) &&
		Boolean(name.trim()) &&
		!newLetter.isPending;

	const handleSend = () => {
		if (newLetter.isPending) return;

		if (!layout.title.trim() || !layout.body.trim()) {
			toast.error("No Letter Title or Body Found, Kindly Restart.");
			return navigate({ to: "/compose" });
		}

		if (isEmail && !EMAIL_REGEX.test(recipientEmail.trim())) {
			return toast.error("Please enter a valid recipient email.");
		}

		if (!isEmail) {
			const trimmedPhone = recipientPhone.trim();
			if (!trimmedPhone.startsWith("+")) {
				return toast.error("Phone number must start with +");
			}
			if (!normalizedPhone || !PHONE_REGEX.test(normalizedPhone)) {
				return toast.error("Invalid phone number");
			}
		}

		if (!EMAIL_REGEX.test(email.trim()) || !name.trim()) {
			return toast.error("Please complete your details.");
		}

		newLetter.mutate(
			{
				...layout,
				preferences: {
					...preferences,
					name: name.trim(),
					email: email.trim(),
					hint: hint.trim() || undefined,
					recipientEmail: isEmail ? recipientEmail.trim() : undefined,
					recipientPhone: !isEmail ? (normalizedPhone ?? undefined) : undefined,
					date: preferences.date || undefined,
					time: preferences.time || undefined,
				},
			},
			{
				onSuccess: (response) => {
					toast.success(
						response.message ||
							"Sending Letter — Please verify the OTP to finalize.",
					);

					setEmailTokens(response.data);
					setPage(3);
				},
				// biome-ignore lint/suspicious/noExplicitAny: <>
				onError: (error: any) => {
					const message =
						error?.response?.data?.message ||
						"Unable to send letter. Please try again later.";

					toast.error(message);
				},
			},
		);
	};

	return (
		<main className="relative bg-white p-6 md:p-10 xl:p-12 rounded-4xl w-full max-w-136.5">
			<CloseBtn onClose={() => goBack(1)} title="Cancel" />

			<section className="flex justify-between gap-x-3">
				<div>
					<h1 className="font-bold text-black text-lg md:text-xl xl:text-2xl">
						A little more information
					</h1>

					<p className="mt-2 font-medium text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						Fill in the details below. Don't worry, your identity stays secret.
					</p>
				</div>

				<div className="flex shrink-0 gap-x-1 bg-[#F5F5F5] p-1 border border-black/4 rounded-3xl h-fit">
					<div className="bg-[#CDCDCD] rounded-3xl w-1.5 h-1.25" />
					<div className="bg-destructive rounded-3xl w-6 h-1.25" />
				</div>
			</section>

			<section className="space-y-5 mt-10 md:mt-12">
				{/* Recipient and delivery channel */}
				<div className="space-y-3">
					<div>
						<h2 className="font-bold text-[11px] text-black md:text-xs">
							Who's the lucky person?
						</h2>

						<p className="mt-1 font-medium text-[10px] text-muted-foreground md:text-xs">
							Choose how you'd like us to deliver your letter.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-3">
						{deliveryOptions.map((option) => {
							const Icon = option.icon;
							const selected = deliveryChannel === option.value;

							return (
								<button
									key={option.value}
									type="button"
									aria-pressed={selected}
									onClick={() =>
										updatePreference({
											deliveryChannel: option.value,
										})
									}
									className={`flex flex-col items-start gap-y-2 p-3 md:p-4 rounded-2xl border text-left duration-200 cursor-pointer ${
										selected
											? "border-destructive bg-destructive/5"
											: "border-black/8 hover:border-destructive/40"
									}`}
								>
									<div className="flex items-center justify-between w-full">
										<Icon
											variant={selected ? "Bold" : "Linear"}
											className={`size-4 md:size-5 ${
												selected ? "text-destructive" : "text-muted-foreground"
											}`}
										/>

										{selected ? (
											<TickCircle
												variant="Bold"
												className="size-4 md:size-5 text-destructive"
											/>
										) : (
											<div className="size-3.5 md:size-4 rounded-full border border-black/15" />
										)}
									</div>

									<div className="space-y-0.5">
										<p className="font-bold text-black text-[11px] md:text-xs xl:text-sm">
											{option.title}
										</p>

										<p className="font-medium text-[8px] text-muted-foreground md:text-[10px]">
											{option.description}
										</p>
									</div>

									<span
										className={`px-2 py-1 rounded-full font-semibold text-[9px] md:text-[10px] ${
											option.value === "email"
												? "bg-emerald-500/10 text-emerald-600"
												: "bg-destructive/10 text-destructive"
										}`}
									>
										{option.price}
									</span>
								</button>
							);
						})}
					</div>

					{isEmail ? (
						<InputField
							id={`recipientEmail`}
							label="Recipient's Email Address"
							type="email"
							value={recipientEmail}
							placeholder="their@email.com"
							infoText="Email delivery is completely free."
							errorText={recipientEmailError}
							onChange={(value) =>
								updatePreference({
									recipientEmail: value,
								})
							}
						/>
					) : (
						<div className="space-y-3">
							<InputField
								id={`recipientPhone`}
								label="Recipient's Phone Number"
								type="tel"
								value={recipientPhone}
								placeholder="+1 555 123 4567"
								infoText="Enter a valid mobile number with country code."
								errorText={recipientPhoneError}
								onChange={(value) =>
									updatePreference({
										recipientPhone: value,
									})
								}
							/>

							<div
								role="note"
								className="flex items-start gap-x-2.5 p-3 rounded-2xl border border-amber-500/15 bg-amber-500/5"
							>
								<div className="grid place-items-center size-7 shrink-0 rounded-full bg-amber-500/10">
									<InfoCircle
										variant="Bold"
										className="size-4 text-amber-600"
									/>
								</div>

								<div className="space-y-1">
									<h3 className="font-bold text-[10px] text-amber-700 md:text-xs">
										SMS delivery charges apply
									</h3>

									<p className="font-medium text-[9px] leading-relaxed text-amber-700/80 md:text-[10px] xl:text-xs">
										Sending via SMS may incur a charge of up to{" "}
										<span className="font-bold">₦{MAX_SMS_PRICE}</span>{" "}
										(approximately{" "}
										<span className="font-bold">${MAX_SMS_PRICE_USD} USD</span>
										). Email delivery remains completely free.
									</p>
								</div>
							</div>
						</div>
					)}
				</div>

				<div className="h-px bg-black/5" />

				<InputField
					id={`name`}
					label="Your Name"
					maxLength={MAX_NAME}
					value={name}
					placeholder="What they know you as"
					onChange={(value) => updatePreference({ name: value })}
				/>

				<InputField
					id={`hint`}
					label="A Hint About You"
					optional
					maxLength={MAX_HINT}
					value={hint}
					placeholder="We met at the coffee shop..."
					infoText="Give them a clue to guess who you are."
					onChange={(value) => updatePreference({ hint: value })}
				/>

				<InputField
					id={`email`}
					label="Your Email"
					type="email"
					value={email}
					placeholder="your@email.com"
					infoText="We'll notify you if they reply. Never shared without your consent."
					errorText={senderEmailError}
					onChange={(value) => updatePreference({ email: value })}
				/>
			</section>

			<section className="flex justify-between items-center gap-2 mt-10 mb-8 font-semibold text-[11px] md:mt-14 md:text-xs xl:text-sm">
				<button
					type="button"
					onClick={() => goBack(1)}
					className={`${buttonBaseClass} hover:border-destructive hover:text-destructive`}
				>
					<ArrowLeft className="size-3 md:size-3.5 xl:size-4" />
					Back
				</button>

				<div className="flex gap-x-2 ml-auto">
					<button
						type="button"
						onClick={clear}
						disabled={newLetter.isPending}
						className={`${buttonBaseClass} hover:border-destructive hover:text-destructive disabled:opacity-50`}
					>
						Clear All
						<Trash className="size-3 md:size-3.5 xl:size-4" />
					</button>

					<button
						type="button"
						onClick={handleSend}
						disabled={!canSend}
						className="flex items-center gap-x-2 bg-destructive hover:bg-transparent px-4 py-2.5 border border-destructive rounded-4xl text-white hover:text-destructive duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-destructive disabled:hover:text-white"
					>
						{newLetter.isPending ? (
							<>
								Sending...
								<Loader className="size-3 md:size-3.5 xl:size-4 animate-spin" />
							</>
						) : (
							<>
								Send
								<Send2 className="size-3 md:size-3.5 xl:size-4" />
							</>
						)}
					</button>
				</div>
			</section>
		</main>
	);
};

export default Form1;
