import { createFileRoute } from '@tanstack/solid-router';

export const Route = createFileRoute('/revalidate-shared')({
  loader: () => ({
    generationId: crypto.randomUUID().slice(0, 8),
    generatedAt: new Date().toISOString(),
    tag: 'revalidate-demo',
  }),
  component: RevalidateSharedPage,
});

function RevalidateSharedPage() {
  const data = Route.useLoaderData();
  return (
    <main data-revalidate-generation-id={data().generationId}>
      <h1>Revalidate Shared Tag (tag: {data().tag})</h1>
      <p>Generation ID: {data().generationId}</p>
      <p>Generated At: {data().generatedAt}</p>
    </main>
  );
}
