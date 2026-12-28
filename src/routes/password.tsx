import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

// UIs
import ErrorState from "@/components/ErrorState";
import Password from "@/pages/Auth/Password";

const searchSchema = z.object({
	email: z.string().trim().pipe(z.email()).optional().catch(undefined),
});

function PasswordRoute() {
	const { email } = Route.useSearch();

	if (email === undefined) {
		return (
			<ErrorState message="A valid email address is required to set your password." />
		);
	}

	return <Password email={email} />;
}

export const Route = createFileRoute("/password")({
	validateSearch: searchSchema,
	head: () => ({
		meta: [{ title: "Set Password | Cupiddart" }],
	}),
	component: PasswordRoute,
});
