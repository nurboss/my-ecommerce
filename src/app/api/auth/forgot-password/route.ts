import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { forgotPasswordSchema } from "@/src/lib/validations/auth";
import { sendPasswordResetEmail } from "@/src/lib/mail";
import crypto from "crypto";

export async function POST(request: Request) {
  console.log("🔵 [START] Forgot Password API hit");

  try {
    // Parse request body
    const body = await request.json();
    console.log("🟡 [BODY RECEIVED]:", body);

    // Validate input (uncomment this if you want validation)
    // const validatedData = forgotPasswordSchema.parse(body);
    // console.log("🟢 [VALIDATED DATA]:", validatedData);

    if (!body?.email) {
      console.warn("⚠️ [MISSING EMAIL]");
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Find user
    console.log("🔍 [DB QUERY] Looking for user:", body.email);
    const user = await prisma.user.findUnique({
      where: { email: body.email },
    });

    console.log("🟣 [USER RESULT]:", user);

    // Don't reveal if user exists or not
    if (!user) {
      console.log("⚪ [USER NOT FOUND] Returning safe response");
      return NextResponse.json({
        message: "If an account exists, a password reset link has been sent.",
      });
    }

    // Delete existing tokens
    console.log("🧹 [DELETE TOKENS] for:", user.email);
    const deleteResult = await prisma.verificationToken.deleteMany({
      where: { identifier: user.email! },
    });
    console.log("🧹 [DELETE RESULT]:", deleteResult);

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    console.log("🔐 [TOKEN GENERATED]:", resetToken);

    // Store token
    console.log("💾 [SAVE TOKEN]");
    const tokenRecord = await prisma.verificationToken.create({
      data: {
        identifier: user.email!,
        token: resetToken,
        expires: new Date(Date.now() + 60 * 60 * 1000),
      },
    });
    console.log("💾 [TOKEN SAVED]:", tokenRecord);

    // Send email
    console.log("📧 [SENDING EMAIL] to:", user.email);
    try {
      await sendPasswordResetEmail(user.email!, resetToken);
      console.log("✅ [EMAIL SENT SUCCESS]");
    } catch (error) {
      console.error("❌ [EMAIL FAILED]:", error);
      return NextResponse.json(
        { error: "Failed to send reset email. Please try again." },
        { status: 500 },
      );
    }

    console.log("🟢 [END SUCCESS]");
    return NextResponse.json({
      message: "If an account exists, a password reset link has been sent.",
    });
  } catch (error: any) {
    console.error("🔥 [GLOBAL ERROR]:", error);

    if (error.errors) {
      console.error("❌ [VALIDATION ERROR]:", error.errors);
      return NextResponse.json(
        { error: "Validation failed", details: error.errors },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
