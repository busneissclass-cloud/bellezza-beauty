// Ad placement placeholder. Renders NOTHING until an ad network is configured.
// Do not display fake advertisements. Configure via NEXT_PUBLIC_ADS_ENABLED
// (not set) and a real ad slot ID when the site is approved for an ad network.
export default function AdSlot({ label }: { label: string }) {
  void label;
  return null;
}
