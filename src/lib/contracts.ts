import { z } from "zod";

export const FeedbackCategorySchema = z.enum(["feature", "bug", "ux"]);
export const FeedbackStatusSchema = z.enum(["planned", "in_progress", "shipped"]);

export const CreateFeedbackSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(120),
  description: z.string().trim().min(5, "Description must be at least 5 characters").max(500),
  category: FeedbackCategorySchema,
});

export type FeedbackCategory = z.infer<typeof FeedbackCategorySchema>;
export type FeedbackStatus = z.infer<typeof FeedbackStatusSchema>;
export type CreateFeedbackInput = z.infer<typeof CreateFeedbackSchema>;

export interface FeedbackItem {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  category: FeedbackCategory;
  status: FeedbackStatus;
  votes: number;
  voterIds: string[];
  createdAt: string;
}
