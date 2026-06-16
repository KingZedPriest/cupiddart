import { createFileRoute } from '@tanstack/react-router';

// UIs
import ComingSoon from "@/pages/ComingSoon";

export const Route = createFileRoute('/signin')({
  head: () => ({
    meta: [
      {
        title: `Signin | Cupiddart`,
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <ComingSoon />
}
