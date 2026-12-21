import { notFound } from "next/navigation";

export default function AdminPreview(): never {
  // Admin authentication is not configured yet; keep the unfinished workspace private.
  notFound();
}
