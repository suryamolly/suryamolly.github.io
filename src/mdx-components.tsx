import type { MDXComponents } from "mdx/types";
import { ArchitectureDiagram, Decision, Flow, PhoneGallery, PhotoGrid, Slide, Stats } from "@/components/projects/CaseStudyBlocks";

const components: MDXComponents = {
  // Case-study and talk blocks, usable in any MDX file without an import.
  ArchitectureDiagram,
  Decision,
  Flow,
  PhoneGallery,
  PhotoGrid,
  Slide,
  Stats,
  // External links open in a new tab; internal links behave normally.
  a: ({ href = "", children, ...props }) => {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ alt = "", ...props }) => <img alt={alt} loading="lazy" className="rounded-xl" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
