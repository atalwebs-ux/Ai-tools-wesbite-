import { Suspense } from "react";
import type { Metadata } from "next";
import AdminClient from "@/components/AdminClient";
import { verifyAdminSession } from "@/lib/auth";
import { readCmsDataAsync, type CmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Admin CMS & SEO | AI Tool Nest",
  robots: { index: false, follow: false },
};

const emptyCms: CmsData = {
  blogs: [],
  categories: [],
  pages: [],
};

async function AdminContent() {
  const initialAuthed = await verifyAdminSession();
  const initialData = initialAuthed ? await readCmsDataAsync() : emptyCms;
  return <AdminClient initialData={initialData} initialAuthed={initialAuthed} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f3f1ea] text-sm text-muted">
          Loading Admin Suite...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
