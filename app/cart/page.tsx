import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";

export default function CartPage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-10">
        <SectionHeading title="Cart" subtitle="Your shopping cart." />
        <EmptyState title="Cart is empty" description="Add items to your cart to continue shopping." />
      </div>
    </main>
  );
}
