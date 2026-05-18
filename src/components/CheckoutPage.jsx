import Navbar from "./Navbar.jsx";
import BackLink from "./BackLink.jsx";
import BillingForm from "./BillingForm.jsx";
import CheckoutSidebar from "./CheckoutSidebar.jsx";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <Navbar />
      <main className="mx-auto max-w-checkout px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <BackLink />
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-8">
          <BillingForm />
          <CheckoutSidebar />
        </div>
      </main>
    </div>
  );
}
