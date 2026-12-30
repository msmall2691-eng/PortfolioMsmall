/**
 * Full-bleed calm chapter bridge between Work (#040c16) and Data (#030a12).
 *
 * Uses Megan's soft underwater luminous ribbon artwork dissolved strictly with
 * static CSS linear-gradients — zero mask-image, zero blur, zero scroll lag.
 */
export function OceanDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[clamp(110px,13vw,165px)] w-full overflow-hidden bg-[#040c16]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/ocean/ribbon-divider.webp"
        alt=""
        loading="lazy"
        width={1280}
        height={720}
        className="block size-full object-cover object-center opacity-80"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #040c16 0%, rgba(4,12,22,0.12) 32%, rgba(3,10,18,0.12) 68%, #030a12 100%)',
        }}
      />
    </div>
  );
}
