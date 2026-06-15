"use client";

import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import AuthGuard from "@/components/auth/AuthGuard";

export default function WishlistPage() {
  return (
    <AuthGuard>
      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-10">
          <SectionHeading title="Wishlist" subtitle="Save items for later." />
          <EmptyState title="No favorites yet" description="Add products to your wishlist to find them quickly." />
        </div>
      </main>
    </AuthGuard>
  );
}
