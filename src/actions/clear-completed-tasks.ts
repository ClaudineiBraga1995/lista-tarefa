"use server";
import { prisma } from "@/utils/db.task";

export const deletedCompletedTasks = async () => {
  try {
    await prisma.tasks.deleteMany({
      where: {
        done: true,
      },
    });

    const allTasks = await prisma.tasks.findMany();
    if (!allTasks) return;
    return allTasks;
  } catch (error) {
    throw error;
  }
};
