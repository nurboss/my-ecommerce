"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle, Spinner } from "@phosphor-icons/react";

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token provided");
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const data = await response.json();

        if (response.ok) {
          setStatus("success");
          setMessage(data.message);
        } else {
          setStatus("error");
          setMessage(data.error || "Verification failed");
        }
      } catch (error) {
        setStatus("error");
        setMessage("Failed to verify email");
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 text-center">
          {status === "loading" && (
            <>
              <Spinner
                size={48}
                className="mx-auto animate-spin text-primary mb-4"
              />
              <h2 className="text-2xl font-bold mb-2">Verifying your email</h2>
              <p className="text-muted-foreground">Please wait...</p>
            </>
          )}

          {status === "success" && (
            <>
              <CheckCircle size={48} className="mx-auto text-green-500 mb-4" />
              <h2 className="text-2xl font-bold mb-2">Email verified!</h2>
              <p className="text-muted-foreground mb-6">{message}</p>
              <Button asChild>
                <Link href="/auth/login">Sign in to your account</Link>
              </Button>
            </>
          )}

          {status === "error" && (
            <>
              <XCircle size={48} className="mx-auto text-red-500 mb-4" />
              <h2 className="text-2xl font-bold mb-2">Verification failed</h2>
              <p className="text-muted-foreground mb-6">{message}</p>
              <div className="space-y-2">
                <Button asChild variant="outline">
                  <Link href="/auth/login">Back to login</Link>
                </Button>
                <p className="text-sm text-muted-foreground">
                  Need a new verification email?{" "}
                  <Link
                    href="/auth/login"
                    className="text-primary hover:underline"
                  >
                    Sign in
                  </Link>{" "}
                  to request one.
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
