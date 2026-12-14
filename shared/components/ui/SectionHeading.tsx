import { Fragment } from "react";

type Props = {
  kicker?: string;
  /** 多行標題用陣列，每個元素一行 */
  title: string | string[];
  lead?: string;
  /** 深色底上的英文小標 */
  light?: boolean;
  as?: "h1" | "h2";
};

/** 區塊標題：英文小標 + 襯線大標 + 說明 */
export function SectionHeading({ kicker, title, lead, light, as: Tag = "h2" }: Props) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <>
      {kicker && <p className={light ? "kicker light" : "kicker"}>{kicker}</p>}
      <Tag>
        {lines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </Tag>
      {lead && <p className="lead2">{lead}</p>}
    </>
  );
}
