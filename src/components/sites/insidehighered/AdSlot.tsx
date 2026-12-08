interface AdSlotProps {
  variant: "billboard" | "leaderboard";
}

// Ad slots are part of the source layout but real creatives are third-party
// served and out of scope, so they render as neutral placeholders.
export function AdSlot({ variant }: AdSlotProps) {
  const heights =
    variant === "billboard"
      ? "h-[60px] md:h-[250px]"
      : "h-[60px] md:h-[90px]";
  return (
    <section className="bg-white py-5 md:py-7" aria-label="Advertisement">
      <a
        href="https://solutions.insidehighered.com/branding"
        className="mx-auto mb-1 block w-fit text-[13px] text-[#868686]"
      >
        Advertisement
      </a>
      <div
        role="presentation"
        className={`mx-auto max-w-[970px] rounded-sm bg-[#f7f7f5] ${heights}`}
      />
    </section>
  );
}
