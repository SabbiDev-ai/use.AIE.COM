import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";

export default function OrdersPage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        <SectionHeading title="Orders" subtitle="Recent purchases." />
        <EmptyState title="No orders yet" description="Your orders will appear here once you complete checkout." />
      </div>
    </main>
  );
}
