import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api-server";

// Catch-all handler to proxy API requests to backend securely
async function handleProxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const resolvedParams = await context.params;
  const pathParts = resolvedParams.path;
  const endpoint = "/" + pathParts.join("/");

  const { searchParams } = new URL(request.url);
  const queryString = searchParams.toString();
  const fullEndpoint = endpoint + (queryString ? `?${queryString}` : "");

  const method = request.method;
  const contentType = request.headers.get("content-type") || "";
  const isMultipart = contentType.includes("multipart/form-data");

  let body: any = undefined;
  if (method !== "GET" && method !== "HEAD") {
    try {
      if (isMultipart) {
        body = await request.formData();
      } else {
        body = await request.json().catch(() => undefined);
      }
    } catch (e) {
      body = undefined;
    }
  }

  // Forward extra headers from the client if needed (e.g. pagination or custom metadata)
  const headersToForward: Record<string, string> = {};
  const rangeHeader = request.headers.get("range");
  if (rangeHeader) {
    headersToForward["Range"] = rangeHeader;
  }

  const result = await apiFetch(fullEndpoint, {
    method,
    headers: headersToForward,
    ...(body !== undefined ? { body: isMultipart ? body : JSON.stringify(body) } : {}),
    skipContentType: isMultipart,
  });

  return NextResponse.json(result.data, { status: result.status });
}

export {
  handleProxy as GET,
  handleProxy as POST,
  handleProxy as PUT,
  handleProxy as PATCH,
  handleProxy as DELETE
};
