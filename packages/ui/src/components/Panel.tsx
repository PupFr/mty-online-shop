import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type PanelProps = ComponentPropsWithoutRef<'section'> & {
  title?: string;
  children?: ReactNode;
};

export function Panel({ title, children, ...props }: PanelProps) {
  return (
    <section {...props}>
      {title ? <h2>{title}</h2> : null}
      {children}
    </section>
  );
}
