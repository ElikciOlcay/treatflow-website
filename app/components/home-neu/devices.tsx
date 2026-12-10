import Image from "next/image";

/**
 * Einheitliche Geräte-Rahmen für App-Screenshots (Studio Aurora).
 * Die Bilder in /images/startseite sind ohne eigene Fensterleiste zugeschnitten.
 */

export function BrowserFrame({
  src,
  alt,
  url = "app.treatflow.io",
  width = 1920,
  height = 1040,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 60vw",
  className = "",
}: {
  src: string;
  alt: string;
  url?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-[0_40px_90px_-40px_rgba(30,27,75,0.45)] ring-1 ring-black/[0.03] sm:rounded-2xl ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/90 px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto hidden rounded-md bg-white px-3 py-0.5 text-[11px] text-gray-400 ring-1 ring-gray-200 sm:block">
          {url}
        </span>
        <span className="hidden w-[42px] sm:block" />
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

export function PhoneFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2.2rem] bg-gray-950 p-[7px] shadow-[0_40px_80px_-30px_rgba(30,27,75,0.6)] ring-1 ring-white/10 ${className}`}
    >
      <div className="overflow-hidden rounded-[1.8rem] bg-white">
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 640px) 45vw, 260px" priority={priority} className="block h-auto w-full" />
      </div>
    </div>
  );
}
