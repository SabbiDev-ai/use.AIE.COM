import SectionHeading from "@/components/SectionHeading";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-[2rem] bg-white p-8 shadow-sm">
        <SectionHeading title="Reset password" subtitle="Choose a new password for your account." />
        <ResetPasswordForm />
      </div>
    </main>
  );
}
