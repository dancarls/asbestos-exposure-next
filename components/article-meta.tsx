import Link from "next/link"

interface ArticleMetaProps {
  /** ISO date the page was last substantively reviewed */
  lastReviewed: string
  /** Optional named medical/professional reviewer */
  reviewer?: string
  /** Reviewer credentials (e.g., "CBOM, MD") */
  reviewerCredentials?: string
}

/**
 * Shared E-E-A-T byline block.
 *
 * Renders under every substantive content page's H1 (or above the sources
 * footer). Keeps the author, review date, and correction pointer visually
 * consistent so Google's quality raters see the same signal on every page.
 */
export function ArticleMeta({ lastReviewed, reviewer, reviewerCredentials }: ArticleMetaProps) {
  return (
    <div className="border-y border-slate-200 py-4 my-6 text-sm text-slate-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div>
        By{" "}
        <span className="font-medium text-slate-800">AsbestosExposure.ca editorial team</span>
        {reviewer && (
          <>
            {" "}&middot; Reviewed by{" "}
            <span className="font-medium text-slate-800">
              {reviewer}
              {reviewerCredentials ? `, ${reviewerCredentials}` : ""}
            </span>
          </>
        )}
      </div>
      <div>
        Last reviewed <time dateTime={lastReviewed}>{lastReviewed}</time>{" "}
        &middot;{" "}
        <Link href="/editorial-policy" className="underline hover:text-slate-800">
          Editorial policy
        </Link>
      </div>
    </div>
  )
}
