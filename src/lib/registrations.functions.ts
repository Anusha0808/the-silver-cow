import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  grade: z.string().trim().max(20),
  division: z.enum(["Not yet competed", "Bronze", "Silver"]),
});

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("registrations").insert({ ...data, grade: data.grade || null });
    if (error) {
      console.error(error);
      throw new Error("Could not save registration");
    }
    return { ok: true };
  });
