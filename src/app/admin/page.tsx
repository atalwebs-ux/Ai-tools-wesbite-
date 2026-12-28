import type { Metadata } from "next";
import AdminClient from "@/components/AdminClient";
import { verifyAdminSession } from "@/lib/auth";
import { readCmsDataAsync, type CmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS & SEO | AI Tool Nest",
  robots: { index: false, follow: false },
};

const emptyCms: CmsData = {
  blogs: [],
  categories: [],
  pages: [],
};

export default async function AdminPage() {
  const initialAuthed = await verifyAdminSession();
  const initialData = initialAuthed ? await readCmsDataAsync() : emptyCms;
  return <AdminClient initialData={initialData} initialAuthed={initialAuthed} />;
}
