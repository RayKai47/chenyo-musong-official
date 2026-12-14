import { ICONS, type IconName } from "@/shared/lib/icons";

/** 線條圖示（圖示清單在 shared/lib/icons.ts） */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
}

/** 六角形底的圖示徽章 */
export function HexBadge({ name }: { name: IconName }) {
  return (
    <span className="badge">
      <Icon name={name} />
    </span>
  );
}
