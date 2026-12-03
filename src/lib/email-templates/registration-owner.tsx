import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface Props {
  registrationId?: string;
  name?: string;
  email?: string;
  grade?: string;
  division?: string;
  parentName?: string;
  parentEmail?: string;
  whatsapp?: string;
  country?: string;
  timezone?: string;
  discoverySource?: string;
  referral?: string;
  kind?: string;
}

const rows: Array<[keyof Props, string]> = [
  ["name", "Student"],
  ["email", "Student email"],
  ["grade", "Grade / school year"],
  ["division", "Contest experience"],
  ["parentName", "Parent or guardian"],
  ["parentEmail", "Parent email"],
  ["whatsapp", "WhatsApp"],
  ["country", "Country"],
  ["timezone", "Time zone"],
  ["discoverySource", "Heard about us through"],
  ["referral", "Referral code"],
];

function RegistrationOwnerEmail(props: Props) {
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>New Silver Cow registration from {props.name || "a student"}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>{props.kind === "trial" ? "New free trial class sign-up" : "New camp registration"}</Heading>
          <Text style={intro}>{props.kind === "trial" ? "A student signed up for the free live trial class." : "A new seat request has been saved for The Silver Cow."}</Text>
          <Section style={details}>
            {rows.map(([key, label]) => (
              <Text key={key} style={row}>
                <strong>{label}:</strong> {props[key] || "Not provided"}
              </Text>
            ))}
          </Section>
          <Text style={footer}>Registration reference: {props.registrationId || "Preview"}</Text>
        </Container>
      </Body>
    </Html>
  );
}

export const template = {
  component: RegistrationOwnerEmail,
  subject: (data: Record<string, string>) =>
    data["kind"] === "trial"
      ? `Free trial class sign-up: ${data["name"] || "student"}`
      : `New Silver Cow registration: ${data["name"] || "student"}`,
  displayName: "New registration — owner alert",
  to: "anuzrella@gmail.com",
  previewData: {
    registrationId: "preview",
    name: "Aisha Shah",
    email: "aisha@example.com",
    grade: "10",
    division: "Done a few contests",
    parentName: "Rohan Shah",
    parentEmail: "rohan@example.com",
    whatsapp: "+1 555 0100",
    country: "United States",
    timezone: "PST",
    discoverySource: "USACO Discord",
    referral: "academy",
  },
} satisfies TemplateEntry;

const main = { backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif", color: "#5f5f5a" };
const container = { maxWidth: "620px", margin: "0 auto", padding: "28px 24px" };
const heading = { color: "#141413", fontSize: "28px", margin: "0 0 12px" };
const intro = { fontSize: "15px", lineHeight: "24px" };
const details = { backgroundColor: "#eef1fd", border: "1px solid #2b4fd8", borderRadius: "6px", padding: "12px 18px", marginTop: "20px" };
const row = { fontSize: "14px", lineHeight: "22px", margin: "5px 0" };
const footer = { color: "#5f5f5a", fontSize: "12px", marginTop: "22px" };
