import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max);

export const DISCOVERY_SOURCES = [
  "Flyer",
  "Friend or classmate",
  "School or teacher",
  "USACO forum or Discord",
  "Social media",
  "Other",
] as const;

export const registrationSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  grade: optionalText(30),
  division: z.enum(["New to contests", "Done a few contests", "Compete regularly"]),
  parentName: z.string().trim().min(1).max(100),
  parentEmail: z.string().trim().email().max(255),
  whatsapp: z
    .string()
    .trim()
    .max(40)
    .regex(/^(\+?[\d\s\-()]{6,30})?$/, "Enter a phone number with country code"),
  country: z.string().trim().min(1).max(100),
  timezone: optionalText(100),
  discoverySource: z.union([z.enum(DISCOVERY_SOURCES), z.literal("")]),
  referral: optionalText(100),
  // "trial" = free live trial class sign-up. No DB column for it yet, so it is
  // recorded in the referral field as TRIAL_TAG and in the owner email subject.
  kind: z.enum(["camp", "trial"]).default("camp"),
});

export const TRIAL_TAG = "FREE TRIAL 13 Dec";

/** Value saved in the referral column: trial sign-ups are tagged so they stand apart from camp seats. */
export function referralFor(data: { kind: "camp" | "trial"; referral: string }): string | null {
  const value = data.kind === "trial" ? [TRIAL_TAG, data.referral].filter(Boolean).join(" · ") : data.referral;
  return value || null;
}

const OWNER_EMAIL = "anuzrella@gmail.com";

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => registrationSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // A student can retry a failed form, but the same address cannot flood the camp inbox.
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { data: recent, error: rateLimitError } = await supabaseAdmin
      .from("registrations")
      .select("id")
      .eq("email", data.email)
      .gte("created_at", tenMinutesAgo)
      .limit(1);
    if (rateLimitError) throw new Error("Could not validate registration");
    if (recent.length > 0) throw new Error("A recent request already exists for this email");

    const { data: saved, error } = await supabaseAdmin
      .from("registrations")
      .insert({
        name: data.name,
        email: data.email,
        grade: data.grade || null,
        division: data.division,
        parent_name: data.parentName || null,
        parent_email: data.parentEmail || null,
        whatsapp: data.whatsapp || null,
        country: data.country || null,
        timezone: data.timezone || null,
        discovery_source: data.discoverySource || null,
        referral: referralFor(data),
      })
      .select("id")
      .single();
    if (error) {
      console.error(error);
      throw new Error("Could not save registration");
    }

    try {
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      await sendTemplateEmail("registration-owner", OWNER_EMAIL, {
        templateData: { ...data, referral: referralFor(data) ?? "", registrationId: saved.id },
        idempotencyKey: `registration-owner-${saved.id}`,
        replyTo: data.email,
      });
    } catch (error) {
      // The saved request remains valid while the new sender domain finishes verification.
      console.error("Registration saved, but the owner email could not be sent", { registrationId: saved.id, error });
    }

    return { ok: true, id: saved.id };
  });
