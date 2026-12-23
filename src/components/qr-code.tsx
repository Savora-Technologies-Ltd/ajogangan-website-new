import QRCode from "qrcode";
import { site } from "@/content/site";

/** Drawn at build time, so no QR library reaches the browser. */
export function QrCode({ className = "" }: { className?: string }) {
  const { modules } = QRCode.create(`${site.url}/download/`, { errorCorrectionLevel: "M" });
  let path = "";
  for (let y = 0; y < modules.size; y++)
    for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) path += `M${x} ${y}h1v1h-1z`;
  return (
    <svg viewBox={`-3 -3 ${modules.size + 6} ${modules.size + 6}`} className={`rounded-xl bg-white ${className}`} role="img" aria-label="QR code to download AjoGangan" shapeRendering="crispEdges">
      <path d={path} fill="#10231d" />
    </svg>
  );
}
