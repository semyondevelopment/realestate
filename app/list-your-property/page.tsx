import { Wizard } from "@/components/wizard/wizard";

export default function ListYourPropertyPage() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-semibold">List your property</h1>
        <p className="mt-2 text-ink/60">Pay a flat $50 to publish your listing. No commission, ever.</p>
        <div className="mt-8">
          <Wizard />
        </div>
      </div>
    </div>
  );
}
