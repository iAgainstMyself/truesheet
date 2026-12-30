import { AdminWaitlist } from "@/components/AdminWaitlist";

export const metadata = {
  title: "Waitlist admin",
  robots: { index: false, follow: false },
};

export default function AdminWaitlistPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <AdminWaitlist />
    </div>
  );
}
