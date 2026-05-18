import Card from "./ui/Card.jsx";
import Button from "./ui/Button.jsx";
import { ArrowRightIcon } from "./icons/ArrowRightIcon.jsx";

export default function PlanSummaryCard() {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">Order Summary</h2>
          <p className="mt-4 text-display-price font-bold text-ink">
            ₹4,999
            <span className="text-xl font-semibold text-ink-secondary">/month</span>
          </p>
          <p className="mt-1 text-sm text-ink-muted">Includes 5,000 credits/mo.</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-primary">
            Selected plan
          </p>
          <p className="mt-0.5 text-xl font-bold text-ink">Startup</p>
        </div>
      </div>

      <Button variant="outline" size="full" className="mt-6">
        Upgrade to Growth Plan
        <ArrowRightIcon />
      </Button>
    </Card>
  );
}
