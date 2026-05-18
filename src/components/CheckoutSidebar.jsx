import PlanSummaryCard from "./PlanSummaryCard.jsx";
import PaymentDetails from "./PaymentDetails.jsx";

export default function CheckoutSidebar() {
  return (
    <aside className="flex flex-col gap-6">
      <PlanSummaryCard />
      <PaymentDetails />
    </aside>
  );
}
