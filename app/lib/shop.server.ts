import { prisma } from "~/lib/db.server";

export async function getOrCreateShop(domain: string) {
  let shop = await prisma.shop.findUnique({
    where: { domain },
  });

  if (!shop) {
    shop = await prisma.shop.create({
      data: { domain },
    });
  }

  return shop;
}
