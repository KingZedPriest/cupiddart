import { createFileRoute } from '@tanstack/react-router';

// UIs
import Home from "@/pages/Home";

export const Route = createFileRoute('/')({
    head: () => ({
        meta: [
            {
                title: `Home | Cupiddart`,
            },
        ],
    }),
    component: Home
})