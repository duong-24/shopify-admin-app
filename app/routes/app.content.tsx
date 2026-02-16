import { json } from "@remix-run/node";
import { useLoaderData, Link } from "@remix-run/react";
import { prisma } from "../lib/db.server";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);

  const contents = await prisma.content.findMany({
    where: {
      shop: {
        domain: session.shop,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return json({ contents });
};

export default function Contents() {
  const { contents } = useLoaderData<typeof loader>();

  return (
    <div style={{ padding: 20 }}>
      <h1>Contents</h1>

      <Link to="/app/content/new">Create New</Link>

      <ul>
        {contents.map((c) => (
          <li key={c.id}>
            {c.title} - {c.type}
          </li>
        ))}
      </ul>
    </div>
  );
}
