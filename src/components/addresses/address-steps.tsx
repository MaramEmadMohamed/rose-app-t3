import { cn } from "@/lib/utils";

type AddressStepsProps = {
  currentStep: 1 | 2;
};

const STEPS = [1, 2] as const;

// The line behind the steps fills up as the user moves forward.
export function AddressSteps({ currentStep }: AddressStepsProps) {
  return (
    <div className="relative py-2">
      <span
        aria-hidden
        className="bg-soft absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full"
      />
      <span
        aria-hidden
        className={cn(
          "bg-primary absolute start-0 top-1/2 h-1 -translate-y-1/2 rounded-full",
          currentStep === 1 ? "w-1/4" : "w-3/4",
        )}
      />

      <ol className="relative flex items-center justify-around">
        {STEPS.map((step) => (
          <li
            key={step}
            aria-current={step === currentStep ? "step" : undefined}
            className={cn(
              "flex size-7 items-center justify-center rounded-full text-sm font-semibold",
              step <= currentStep
                ? "bg-primary text-inverse"
                : "bg-soft text-soft",
            )}
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
