import { cn } from "@/lib/utils";

type AddressStepsProps = {
  currentStep: 1 | 2;
};

// Where each circle sits on the line and how much of the line is filled
// when that step is open. The numbers are measured from Figma.
const STEPS = [
  { number: 1, position: "start-[30%]", filled: "w-[28%]" },
  { number: 2, position: "start-[73%]", filled: "w-[73%]" },
] as const;

export function AddressSteps({ currentStep }: AddressStepsProps) {
  // Variables
  const filledWidth = STEPS[currentStep - 1].filled;

  return (
    <div className="relative h-6.25">
      <span
        aria-hidden
        className="bg-border absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full"
      />
      <span
        aria-hidden
        className={cn(
          "bg-primary absolute start-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full",
          filledWidth,
        )}
      />

      <ol>
        {STEPS.map((step) => (
          <li
            key={step.number}
            aria-current={step.number === currentStep ? "step" : undefined}
            className={cn(
              "absolute top-0 -ms-3 flex size-6.25 items-center justify-center rounded-full text-sm font-semibold",
              step.position,
              step.number <= currentStep
                ? "bg-primary text-inverse"
                : "bg-border text-soft",
            )}
          >
            {step.number}
          </li>
        ))}
      </ol>
    </div>
  );
}
