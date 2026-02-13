import { createFileRoute } from '@tanstack/react-router';

// UIs
import Letter from "@/pages/Letter";

export const Route = createFileRoute('/letter/$letterId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Letter />
}
