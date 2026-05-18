import Card from "./ui/Card.jsx";
import Button from "./ui/Button.jsx";
import InputField from "./ui/InputField.jsx";
import SelectField from "./ui/SelectField.jsx";

const STATES = [
  "Andhra Pradesh",
  "Delhi",
  "Karnataka",
  "Maharashtra",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

const CITIES = [
  { value: "mumbai", label: "Mumbai" },
  { value: "bengaluru", label: "Bengaluru" },
  { value: "delhi", label: "New Delhi" },
  { value: "hyderabad", label: "Hyderabad" },
];

export default function BillingForm() {
  return (
    <Card>
      <h1 className="text-2xl font-bold leading-8 text-ink">Review your details</h1>
      <h2 className="mt-1 text-base font-semibold text-ink">Billing Information</h2>

      <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
          <InputField
            id="company"
            name="company"
            label="Company Name"
            placeholder="abhigyan"
          />
          <InputField
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="abhigyan.pandey@getreelax.com"
          />
          <InputField
            id="gst"
            name="gst"
            label="GST Number (Optional)"
            placeholder="GST Number"
          />
          <InputField
            id="pan"
            name="pan"
            label="PAN Number (Optional)"
            placeholder="PAN Number"
          />
          <InputField
            id="premise"
            name="premise"
            label="Premise/House no."
            placeholder="Premise/House no."
          />
          <InputField id="street" name="street" label="Street" placeholder="Street" />
          <SelectField
            id="state"
            name="state"
            label="State"
            placeholder="Select state"
            options={STATES}
          />
          <SelectField
            id="city"
            name="city"
            label="City"
            placeholder="Select city"
            options={CITIES}
          />
          <InputField
            id="country"
            name="country"
            label="Country"
            defaultValue="India"
            disabled
          />
          <InputField
            id="pincode"
            name="pincode"
            label="Pin Code"
            placeholder="Pincode"
            inputMode="numeric"
          />
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Button variant="ghost" size="lg" type="button">
            Cancel
          </Button>
          <Button variant="primary" size="lg" type="submit">
            Save Details
          </Button>
        </div>
      </form>
    </Card>
  );
}
