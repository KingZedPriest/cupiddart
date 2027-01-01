import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeSlash, InfoCircle } from "iconsax-reactjs";
import { useState } from "react";

const MIN_PASSWORD_LENGTH = 8;

const CreatePassword = ({ email }: { email: string }) => {
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);

	const trimmedLength = password.trim().length;
	const isValid = trimmedLength >= MIN_PASSWORD_LENGTH;
	const showError = password.length > 0 && !isValid;

	const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!isValid) return;
	};

	return (
		<main className="flex items-center justify-center h-dvh p-2">
			<form
				onSubmit={handleSubmit}
				className="bg-white rounded-3xl w-full max-w-136.5 p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12"
			>
				<img
					src="password.svg"
					alt="Password Icon"
					className="size-8 md:size-10 lg:size-12 xl:size-14"
				/>

				<section className="mt-4">
					<h1 className="text-lg md:text-xl xl:text-2xl font-bold">
						Create your password
					</h1>
					<p className="smallText text-faint-foreground mt-2">
						Your email is already verified:{" "}
						<span className="text-foreground font-semibold">{email}</span>
					</p>
				</section>

				<section className="my-6 md:my-8 lg:my-10 xl:my-12">
					<label
						htmlFor="password"
						className="block smallestText cursor-pointer mb-1 font-bold"
					>
						Choose a password
					</label>

					<div className="relative flex items-center">
						<input
							id={`password`}
							name="password"
							type={showPassword ? "text" : "password"}
							value={password}
							autoComplete="new-password"
							aria-invalid={showError}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="At least 8 characters"
							className={`w-full h-11 pl-3 pr-11 border rounded-xl outline-0 duration-200 placeholder:font-normal placeholder:tracking-normal placeholder:text-[11px] md:placeholder:text-xs xl:placeholder:text-sm placeholder:text-faint-foreground ${
								showError
									? "border-destructive/60 focus:border-destructive bg-destructive/2"
									: "border-border/50 focus:border-destructive"
							} ${
								!showPassword && password.length > 0
									? "text-2xl tracking-[0.2em] leading-none font-bold"
									: "smallText"
							}`}
						/>

						<button
							type="button"
							aria-label={showPassword ? "Hide password" : "Show password"}
							onClick={() => setShowPassword((prev) => !prev)}
							className="absolute right-3 flex items-center justify-center text-faint-foreground hover:text-foreground duration-200 cursor-pointer"
						>
							{showPassword ? (
								<EyeSlash className="size-4 md:size-4.5 xl:size-5" />
							) : (
								<Eye className="size-4 md:size-4.5 xl:size-5" />
							)}
						</button>
					</div>

					{showError && (
						<div
							role="alert"
							className="flex items-center gap-x-1 mt-1.5 text-destructive"
						>
							<InfoCircle
								className="size-3 shrink-0 md:size-3.5"
								variant="Bold"
							/>
							<p className="font-medium text-[10px] md:text-[11px]">
								Password must be at least {MIN_PASSWORD_LENGTH} characters.
							</p>
						</div>
					)}
				</section>

				<button
					type="submit"
					disabled={!isValid}
					className="smallText font-semibold rounded-full bg-destructive text-destructive-foreground px-4 py-2.5 inline-flex items-center duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
				>
					Create Password
					<ArrowRight className="ml-2 inline size-4" />
				</button>

				<p className="smallText text-faint-foreground mt-4">
					By creating a password, you agree to our{" "}
					<Link to="/terms" className="text-destructive font-medium">
						Terms of Service
					</Link>{" "}
					and{" "}
					<Link to="/privacy" className="text-destructive font-medium">
						Privacy Policy.
					</Link>
				</p>
			</form>
		</main>
	);
};

export default CreatePassword;
