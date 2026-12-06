import React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

/*
 * ReUI / shadcn accordion primitive pattern.
 * The composition mirrors the public ReUI c-accordion-1 registry example:
 * Accordion > AccordionItem > AccordionTrigger + AccordionContent.
 */
export function Accordion({ className = "", ...props }) {
  return <AccordionPrimitive.Root data-slot="accordion" className={"reui-accordion " + className} {...props}/>;
}

export function AccordionItem({ className = "", ...props }) {
  return <AccordionPrimitive.Item data-slot="accordion-item" className={"reui-accordion-item " + className} {...props}/>;
}

export function AccordionTrigger({ className = "", children, ...props }) {
  return <AccordionPrimitive.Header className="reui-accordion-header">
    <AccordionPrimitive.Trigger data-slot="accordion-trigger" className={"reui-accordion-trigger " + className} {...props}>
      <span>{children}</span><ChevronDown className="reui-accordion-chevron" size={16} aria-hidden="true"/>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>;
}

export function AccordionContent({ className = "", children, ...props }) {
  return <AccordionPrimitive.Content data-slot="accordion-content" className={"reui-accordion-content " + className} {...props}>
    <div className="reui-accordion-content-inner">{children}</div>
  </AccordionPrimitive.Content>;
}
