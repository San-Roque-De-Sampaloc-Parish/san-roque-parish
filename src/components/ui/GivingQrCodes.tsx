import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

type QrCode = {
  _key: string;
  label: string | null;
  note?: string | null;
  image: { asset?: { _ref: string } | null; alt?: string | null } | null;
};

/** Parish-approved QR codes for giving. Shown uncropped on white so they always scan. */
export function GivingQrCodes({ codes, compact = false }: { codes: QrCode[] | null | undefined; compact?: boolean }) {
  const list = (codes ?? []).filter((c) => c.image?.asset);
  if (list.length === 0) return null;

  return (
    <ul className={`grid gap-5 ${compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
      {list.map((code) => (
        <li key={code._key} className="rounded-2xl border border-border bg-white p-4 text-center">
          <div className="relative mx-auto aspect-square w-full max-w-64">
            <Image
              src={urlFor(code.image as Parameters<typeof urlFor>[0]).width(640).url()}
              alt={code.image?.alt ?? `${code.label ?? "Giving"} QR code`}
              fill
              sizes={compact ? "200px" : "256px"}
              className="object-contain"
            />
          </div>
          <p className={`mt-3 font-semibold text-charcoal ${compact ? "text-base" : "text-lg"}`}>{code.label}</p>
          {code.note && <p className="mt-1 text-sm text-charcoal-light">{code.note}</p>}
          {/* On a phone you can't scan your own screen: open the full image so it can be saved and uploaded in the wallet app. */}
          <a
            href={urlFor(code.image as Parameters<typeof urlFor>[0]).url()}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet mt-1 text-sm"
          >
            View full size to save<span className="sr-only"> the {code.label} QR code (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
