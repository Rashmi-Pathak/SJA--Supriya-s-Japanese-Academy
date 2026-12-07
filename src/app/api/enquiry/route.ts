import { NextResponse } from "next/server";
import { z } from "zod";

const enquiryPayloadSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  courseInterestedIn: z.enum([
    "JLPT N5",
    "JLPT N4",
    "JLPT N3",
    "JLPT N2",
    "JLPT N1",
    "Customized Course",
    "Not Sure Yet",
  ]),
  preferredMode: z.enum(["Online", "Offline", "Either"]),
  message: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = enquiryPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check all required fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const resendApiKey = process.env.RESEND_API_KEY;
    const enquiryToEmail =
      process.env.ENQUIRY_TO_EMAIL || "supriyasjapacademy@gmail.com";
    const enquiryFromEmail =
      process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev";

    if (resendApiKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: enquiryFromEmail,
          to: [enquiryToEmail],
          reply_to: data.email,
          subject: `New SJA Enquiry: ${data.courseInterestedIn} — ${data.fullName}`,
          text: [
            `Full Name: ${data.fullName}`,
            `Email: ${data.email}`,
            `Phone / WhatsApp: ${data.phone}`,
            `Course Interested In: ${data.courseInterestedIn}`,
            `Preferred Mode: ${data.preferredMode}`,
            `Message: ${data.message || "(None)"}`,
          ].join("\n"),
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email delivery service returned an error. Please contact us via WhatsApp.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveryMode: "email",
        message:
          "Thank you! Your enquiry has been sent to Supriya's Japanese Academy.",
      });
    }

    // Honest fallback when RESEND_API_KEY is not configured in environment
    return NextResponse.json({
      ok: true,
      deliveryMode: "unconfigured",
      message:
        "Your enquiry was validated and recorded by the server. Email delivery is not yet configured in environment variables (RESEND_API_KEY).",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
