import { createFileRoute } from '@tanstack/react-router';

// UIs
import ComingSoon from "@/pages/ComingSoon";

export const Route = createFileRoute('/signin')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ComingSoon />
}
