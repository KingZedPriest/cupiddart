import { createFileRoute } from "@tanstack/react-router";

import Loading from "@/components/Loader";
import Compose from "@/pages/Compose";

export const Route = createFileRoute("/compose")({
	head: () => ({
		meta: [
			{
				title: `Compose | Cupiddart`,
			},
		],
	}),
	component: Compose,
	pendingComponent: () => <Loading message="Your Canvas is Loading" />,
});
