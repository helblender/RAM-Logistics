import logo from "@/assets/ram-logistics-logo.png.asset.json";
export function Logo({ className = "h-12 w-auto" }: { className?: string }) {
  return <img src={logo.url} alt="RAM Logistics logo" width={1130} height={470} className={className} />;
}
