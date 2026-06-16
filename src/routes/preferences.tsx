import { createFileRoute } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';
import { z } from 'zod';

import ErrorState from '@/components/ErrorState';
import Preferences from "@/pages/Preferences";

const schema = z.object({
  page: z
    .coerce
    .number()
    .refine((val) => [1, 2, 3].includes(val), {
      message: "Invalid page",
    })
    .default(1),
});


export const Route = createFileRoute('/preferences')({
  head: () => ({
    meta: [
      {
        title: `Preferences | Cupiddart`,
      },
    ],
  }),
  validateSearch: zodValidator(schema),
  errorComponent: ({ error }) => (
    <ErrorState message={error.message} />
  ),
  component: RouteComponent,
});


function RouteComponent() {
  return <Preferences />
}
