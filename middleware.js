import { NextResponse } from "next/server";

export function middleware(request) {
  const key = process.env.OPERATOR_KEY;
  if (process.env.NODE_ENV === "production" &&
      (!key || key.length < 32 || request.headers.get("x-operator-key") !== key)) {
    return new NextResponse("Operator access required", { status: 403 });
  }
  const headers = new Headers(request.headers);
  headers.delete("x-operator-key");
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
