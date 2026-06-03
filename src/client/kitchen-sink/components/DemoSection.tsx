import React, { forwardRef } from "react";
import "./DemoSection.css";

interface Props {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

const DemoSection = forwardRef<HTMLElement, Props>(
  ({ id, title, description, children }, ref) => (
    <section ref={ref} id={id} className="demo-section">
      <h2 className="demo-section__title">{title}</h2>
      {description && <p className="demo-section__desc">{description}</p>}
      <div className="demo-section__content">{children}</div>
    </section>
  )
);

export default DemoSection;
