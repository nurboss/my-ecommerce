import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { hashPassword, generateToken } from "@/src/lib/auth";
import { registerSchema } from "@/src/lib/validations/auth";
import { sendVerificationEmail } from "@/src/lib/mail";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Received registration data: =>", body);
    // const validatedData = registerSchema.parse(body);
    // console.log("Received validatedData data: ==>", validatedData);
    // Check if user exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: body.email }],
      },
    });
    console.log("existingUser: ===>", existingUser);

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 },
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(body.password);

    // Create user
    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
        role: "CUSTOMER",
      },
    });

    // Generate verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");
    await prisma.verificationToken.create({
      data: {
        identifier: user.email!,
        token: verificationToken,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      },
    });

    // Send verification email
    try {
      await sendVerificationEmail(user.email!, verificationToken);
    } catch (error) {
      console.error("Failed to send verification email:", error);
      // Continue anyway - user can request new verification email
    }

    // Generate JWT token
    const token = generateToken(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error: any) {
    if (error.errors) {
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
