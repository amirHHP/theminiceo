/**
 * Zero-dependency AWS Signature Version 4 (SigV4) S3 Presigned GET URL generator.
 * Designed for ArvanCloud Object Storage (S3-compatible) and Cloudflare Workers Web Crypto.
 */

export interface S3PresignOptions {
  endpoint: string;
  bucket: string;
  key: string;
  accessKeyId: string;
  secretAccessKey: string;
  region?: string;
  expiresSeconds?: number;
  addressingStyle?: "path" | "virtual";
  responseContentDisposition?: string;
  responseContentType?: string;
  now?: Date;
}

const enc = new TextEncoder();

/**
 * RFC 3986 percent-encoding required by AWS SigV4 canonical request spec.
 */
export function rfc3986Encode(str: string): string {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`
  );
}

/**
 * Encodes an S3 object key segment by segment while preserving forward slashes.
 */
export function encodeS3Key(key: string): string {
  const cleaned = key.replace(/^\/+/, "");
  return cleaned
    .split("/")
    .map((segment) => rfc3986Encode(segment))
    .join("/");
}

function toHex(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = "";
  for (let i = 0; i < arr.length; i++) {
    out += arr[i].toString(16).padStart(2, "0");
  }
  return out;
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(input));
  return toHex(digest);
}

async function hmacSha256(keyBytes: Uint8Array | ArrayBuffer, message: string): Promise<ArrayBuffer> {
  const rawKey = keyBytes instanceof Uint8Array ? keyBytes : new Uint8Array(keyBytes);
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return crypto.subtle.sign("HMAC", cryptoKey, enc.encode(message));
}

function formatAmzDates(date: Date): { amzDate: string; dateStamp: string } {
  const iso = date.toISOString(); // YYYY-MM-DDTHH:mm:ss.sssZ
  const dateStamp = iso.slice(0, 10).replace(/-/g, "");
  const timeStamp = iso.slice(11, 19).replace(/:/g, "");
  return {
    amzDate: `${dateStamp}T${timeStamp}Z`,
    dateStamp,
  };
}

/**
 * Generates an AWS SigV4 presigned GET URL for ArvanCloud S3 or any S3-compatible bucket.
 */
export async function createS3PresignedGetUrl(options: S3PresignOptions): Promise<string> {
  const endpointUrl = new URL(options.endpoint.trim());
  const bucket = options.bucket.trim();
  const key = options.key.trim().replace(/^\/+/, "");
  const region = (options.region || "us-east-1").trim();
  const addressingStyle = options.addressingStyle === "virtual" ? "virtual" : "path";
  const expires = Math.min(Math.max(Math.floor(options.expiresSeconds ?? 7200), 1), 604800);
  const now = options.now ?? new Date();
  const { amzDate, dateStamp } = formatAmzDates(now);

  const basePath = endpointUrl.pathname.replace(/\/+$/, "");
  const encodedKey = encodeS3Key(key);
  const encodedBucket = rfc3986Encode(bucket);

  let hostHeader: string;
  let canonicalUri: string;
  let baseOrigin: string;

  if (addressingStyle === "virtual") {
    hostHeader = `${bucket}.${endpointUrl.host}`;
    baseOrigin = `${endpointUrl.protocol}//${hostHeader}`;
    canonicalUri = `${basePath}/${encodedKey}` || "/";
  } else {
    hostHeader = endpointUrl.host;
    baseOrigin = `${endpointUrl.protocol}//${endpointUrl.host}`;
    canonicalUri = `${basePath}/${encodedBucket}/${encodedKey}`;
  }
  if (!canonicalUri.startsWith("/")) {
    canonicalUri = `/${canonicalUri}`;
  }

  const credentialScope = `${dateStamp}/${region}/s3/aws4_request`;
  const queryEntries: Array<[string, string]> = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${options.accessKeyId}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(expires)],
    ["X-Amz-SignedHeaders", "host"],
  ];

  if (options.responseContentDisposition) {
    queryEntries.push(["response-content-disposition", options.responseContentDisposition]);
  }
  if (options.responseContentType) {
    queryEntries.push(["response-content-type", options.responseContentType]);
  }

  // Canonical query string must be sorted by encoded parameter name, then value.
  const encodedPairs = queryEntries
    .map(([k, v]) => [rfc3986Encode(k), rfc3986Encode(v)] as [string, string])
    .sort((a, b) => (a[0] === b[0] ? (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) : a[0] < b[0] ? -1 : 1));

  const canonicalQueryString = encodedPairs.map(([k, v]) => `${k}=${v}`).join("&");
  const canonicalHeaders = `host:${hostHeader.toLowerCase()}\n`;
  const signedHeaders = "host";
  const payloadHash = "UNSIGNED-PAYLOAD";

  const canonicalRequest = [
    "GET",
    canonicalUri,
    canonicalQueryString,
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const canonicalRequestHash = await sha256Hex(canonicalRequest);
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    canonicalRequestHash,
  ].join("\n");

  const kDate = await hmacSha256(enc.encode(`AWS4${options.secretAccessKey}`), dateStamp);
  const kRegion = await hmacSha256(kDate, region);
  const kService = await hmacSha256(kRegion, "s3");
  const kSigning = await hmacSha256(kService, "aws4_request");
  const signature = toHex(await hmacSha256(kSigning, stringToSign));

  return `${baseOrigin}${canonicalUri}?${canonicalQueryString}&X-Amz-Signature=${signature}`;
}
