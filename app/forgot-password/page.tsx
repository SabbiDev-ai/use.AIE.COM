import SectionHeading from "@/components/SectionHeading";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-[2rem] bg-white p-8 shadow-sm">
        <SectionHeading title="Forgot password" subtitle="Enter the email for your account." />
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
