import type { ItemGalleryProps } from "./types";

export function ItemGallery({ crops, image }: ItemGalleryProps) {
  if (crops.length === 0) {
    return null;
  }

  return (
    <section className="pb-12">
      <div className="mx-auto grid w-full max-w-[1308px] gap-5 px-5 sm:px-8 lg:grid-cols-3 lg:px-10">
        {crops.map((crop) => (
          <div
            aria-label={crop.label}
            className="h-[260px] overflow-hidden rounded-[18px] border border-line bg-cream-deep shadow-[0_16px_42px_rgba(13,28,47,0.06)]"
            key={crop.label}
            role="img"
          >
            <span
              className="block h-full w-full bg-no-repeat"
              style={{
                backgroundImage: `url(${image})`,
                backgroundPosition: crop.position,
                backgroundSize: "305% auto",
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
