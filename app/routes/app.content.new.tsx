import { json, redirect } from "@remix-run/node";
import { Form, useActionData } from "@remix-run/react";
import { prisma } from "../lib/db.server";
import { getOrCreateShop } from "../lib/shop.server";
import { authenticate } from "../shopify.server";

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();

  const title = formData.get("title") as string;
  const type = formData.get("type") as string;
  const body = formData.get("body") as string;

  if (!title) {
    return json({ error: "Title is required" }, { status: 400 });
  }

  const shop = await getOrCreateShop(session.shop);

  await prisma.content.create({
    data: {
      title,
      type,
      body: body ? JSON.parse(body) : {},
      shopId: shop.id,
    },
  });

  return redirect("/app/contents");
};

export default function NewContent() {
  const actionData = useActionData();

  return (
    <div style={{ padding: 20 }}>
      <h1>Create Content</h1>

      {actionData?.error && (
        <p style={{ color: "red" }}>{actionData.error}</p>
      )}

      <Form method="post">
        <div>
          <label>Title</label>
          <input name="title" type="text" required />
        </div>

        <div>
          <label>Type</label>
          <select name="type">
            <option value="recipe">Recipe</option>
            <option value="guide">Guide</option>
            <option value="blog">Blog</option>
          </select>
        </div>

        <div>
          <label>Body (JSON)</label>
          <textarea name="body" rows={6} />
        </div>

        <button type="submit">Create</button>
      </Form>
    </div>
  );
}