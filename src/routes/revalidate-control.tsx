import { createFileRoute } from '@tanstack/solid-router';

export const Route = createFileRoute('/revalidate-control')({
  loader: () => ({
    generationId: crypto.randomUUID().slice(0, 8),
    generatedAt: new Date().toISOString(),
    tag: 'revalidate-control',
  }),
  component: RevalidateControlPage,
});

function RevalidateControlPage() {
  const data = Route.useLoaderData();
  return (
    <main data-revalidate-generation-id={data().generationId}>
      <h1>Revalidate Control (tag: {data().tag})</h1>
      <p>Generation ID: {data().generationId}</p>
      <p>Generated At: {data().generatedAt}</p>
    </main>
  );
}
