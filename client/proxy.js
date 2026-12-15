import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const MAINTENANCE_MODE = false;

export default clerkMiddleware((auth, req) => {
  if (MAINTENANCE_MODE) {
    return new NextResponse(
      `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Under Maintenance</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: Arial, sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#f8fafc; text-align:center;">
            <div>
              <h1>We'll Be Back Soon!</h1>
              <p>Our website is temporarily unavailable for maintenance.</p>
              <p>Please visit us again soon.</p>
            </div>
          </body>
        </html>
      `,
      {
        status: 503,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Retry-After": "3600",
        },
      }
    );
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
