import "server-only";
import { ILike } from "typeorm";
import { getDb } from "@/db";
import { Application } from "@/db/entities/application";
import { ApplicationStatus } from "@/lib/constants";

export const PAGE_SIZE = 10;

export type ListApplicationsParams = {
  userId: string;
  search?: string;
  status?: ApplicationStatus;
  page?: number;
};

export async function listApplications({
  userId,
  search,
  status,
  page = 1,
}: ListApplicationsParams) {
  if (!userId) throw new Error("userId is required");

  const currentPage = Number.isInteger(page) && page > 0 ? page : 1;

  const db = await getDb();
  const repo = db.getRepository(Application);

  const base = { userId, status };
  const text = search?.trim();

  const where = text
    ? [
        { ...base, company: ILike(`%${text}%`) },
        { ...base, position: ILike(`%${text}%`) },
      ]
    : base;

  const [items, total] = await repo.findAndCount({
    where,
    order: { appliedAt: "DESC", createdAt: "DESC" },
    skip: (currentPage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  return {
    items,
    total,
    page: currentPage,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}