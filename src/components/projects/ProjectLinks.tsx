import { ExternalLink, Globe, Package, Smartphone } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GithubIcon } from "@/components/icons";

const secondary =
  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors";

/** External links for a project: live site, pub.dev, GitHub, app stores. */
export function ProjectLinks({ links }: { links: Project["links"] }) {
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      {links.live && (
        <a
          href={links.live}
          {...external}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white shadow-xs transition-all"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Live Platform</span>
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>
      )}

      {links.pubDev && (
        <a
          href={links.pubDev}
          {...external}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-sky-600 hover:bg-sky-500 text-white shadow-xs transition-colors"
        >
          <Package className="w-3.5 h-3.5" />
          <span>View on pub.dev</span>
        </a>
      )}

      {links.github && (
        <a href={links.github} {...external} className={secondary}>
          <GithubIcon className="w-3.5 h-3.5" />
          <span>GitHub Repo</span>
        </a>
      )}

      {links.playStore && (
        <a href={links.playStore} {...external} className={secondary}>
          <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
          <span>Google Play</span>
        </a>
      )}

      {links.itsAllWidgets && (
        <a href={links.itsAllWidgets} {...external} className="inline-flex rounded-lg transition-opacity hover:opacity-85">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${links.itsAllWidgets}/badge.svg`}
            alt="Listed on It's All Widgets"
            height={34}
            className="h-[34px] w-auto"
            loading="lazy"
          />
        </a>
      )}

      {links.appStore && (
        <a href={links.appStore} {...external} className={secondary}>
          <ExternalLink className="w-3.5 h-3.5 text-sky-500" />
          <span>App Store</span>
        </a>
      )}
    </>
  );
}
