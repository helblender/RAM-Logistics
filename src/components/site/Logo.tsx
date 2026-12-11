const logos = import.meta.glob<string>("/src/assets/ram-logistics-logo.png", {
  eager: true,
  import: "default",
  query: "?url",
});
const logo = logos["/src/assets/ram-logistics-logo.png"];

export function Logo({ className = "h-12 w-auto" }: { className?: string }) {
  if (logo) {
    return <img src={logo} alt="RAM Logistics logo" width={1130} height={470} className={className} />;
  }

  return (
    <span className={`inline-flex items-center whitespace-nowrap text-lg font-extrabold ${className}`}>
      RAM Logistics
    </span>
  );
}
