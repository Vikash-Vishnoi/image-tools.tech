import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const LAST_MODIFIED_CACHE = new Map<string, string>();

function normalizeDateOnly(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  return new Date(value).toISOString().slice(0, 10);
}

export function toDateOnly(value: string): string {
  return normalizeDateOnly(value);
}

export function getLastModifiedDate(filePath: string): string {
  const cached = LAST_MODIFIED_CACHE.get(filePath);
  if (cached) {
    return cached;
  }

  let dateValue = "";

  try {
    dateValue = execFileSync("git", ["log", "-1", "--format=%cs", "--", filePath], {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    try {
      dateValue = fs.statSync(path.join(process.cwd(), filePath)).mtime.toISOString().slice(0, 10);
    } catch {
      dateValue = "";
    }
  }

  if (!dateValue) {
    throw new Error(`Unable to determine last modified date for ${filePath}`);
  }

  const normalized = normalizeDateOnly(dateValue);
  LAST_MODIFIED_CACHE.set(filePath, normalized);
  return normalized;
}