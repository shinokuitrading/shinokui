import { ReactNode } from "react";

type Props = {
  id?: string;
  lang?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, lang, children, className }: Props) {
  return (
    <section
      id={id}
      lang={lang}
      className={`section-padding section-narrow ${className ?? ""}`}
    >
      {children}
    </section>
  );
}