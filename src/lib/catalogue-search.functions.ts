import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { searchPublicCatalogue } from "./catalogue-search.server";

export const searchCatalogue = createServerFn({ method: "GET" })
  .inputValidator(z.object({
    department: z.enum(["all", "nursery", "primary", "secondary", "alevel", "university", "stories", "reference", "stationery", "faith", "more"]),
    q: z.string().max(256).optional(), class: z.string().max(80).optional(),
    subject: z.string().max(160).optional(), sort: z.string().max(20).optional(),
    page: z.number().int().min(1).max(1_000_000),
  }))
  .handler(({ data }) => searchPublicCatalogue(data));
