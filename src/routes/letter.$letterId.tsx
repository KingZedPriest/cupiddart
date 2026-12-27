import { createFileRoute } from '@tanstack/react-router';

// UIs
import Letter from "@/pages/Letter";

export const Route = createFileRoute('/letter/$letterId')({
  head: () => ({
    meta: [
      {
        title: `Letter | Cupiddart`,
      },
    ],
  }),
  // loader: ({ context, params }) =>
  //   context.queryClient.ensureQueryData({
  //     queryKey: ['letter', params.letterId],
  //     queryFn: () => getLetter(params.letterId),
  //   }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Letter />
}


// function RouteComponent() {
//   const { letterId } = Route.useParams();

//   const { data: letter } = useQuery({
//     queryKey: ['letter', letterId],
//     queryFn: () => getLetter(letterId),
//   });

//   return <Letter letter={letter} />;
// }

// import { createFileRoute } from '@tanstack/react-router';

// // UIs
// import Letter from '@/pages/Letter';
// import { getLetter } from '@/api/letters';

// export const Route = createFileRoute('/letter/$letterId')({
//   head: () => ({
//     meta: [
//       {
//         title: 'Letter | Cupiddart',
//       },
//     ],
//   }),

//   // 1. LOADER (SSR + prefetch + cache hydration)
//   loader: async ({ context, params }) => {
//     return context.queryClient.ensureQueryData({
//       queryKey: ['letter', params.letterId],
//       queryFn: () => getLetter(params.letterId),
//     });
//   },

//   // 2. LOADING STATE (before loader resolves)
//   pendingComponent: () => {
//     return (
//       <div className="p-4">
//         Loading letter...
//       </div>
//     );
//   },

//   // 3. ERROR STATE (loader + render errors)
//   errorComponent: ({ error }) => {
//     return (
//       <div className="p-4 text-red-500">
//         <h2>Failed to load letter</h2>
//         <pre>{error.message}</pre>
//       </div>
//     );
//   },

//   component: RouteComponent,
// });

// function RouteComponent() {
//   const letter = Route.useLoaderData();

//   return <Letter letter={letter} />;
// }

// import { useQuery } from '@tanstack/react-query';

// function RouteComponent() {
//   const { letterId } = Route.useParams();

//   const { data: letter } = useQuery({
//     queryKey: ['letter', letterId],
//     queryFn: () => getLetter(letterId),
//   });

//   return <Letter letter={letter} />;
// }