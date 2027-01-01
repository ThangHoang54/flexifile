import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import {
  CATEGORY_HUB_BY_SLUG,
  CATEGORY_HUB_PAGES,
  CONVERSION_PAGE_BY_SLUG,
} from '../../../core/seo/seoRoutes';
import NotFoundPage from '../../../shared/components/NotFoundPage';

const CategoryHubPage = () => {
  const { category } = useParams();
  const hub = category ? CATEGORY_HUB_BY_SLUG[category.toLowerCase()] : null;

  if (!hub) {
    return <NotFoundPage />;
  }

  const featuredPages = hub.featuredSlugs
    .map((slug) => CONVERSION_PAGE_BY_SLUG[slug])
    .filter(Boolean);

  const otherCategories = CATEGORY_HUB_PAGES.filter((item) => item.slug !== hub.slug);

  return (
    <main className="bg-paper text-ink py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted">
            <li>
              <Link to="/" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-subtle" />
            </li>
            <li>
              <Link to="/convert" className="hover:text-accent transition-colors">
                Convert
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-subtle" />
            </li>
            <li aria-current="page" className="text-ink">
              {hub.h1}
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <header className="rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-6 sm:p-10 space-y-5">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight text-balance">
            {hub.h1}
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty max-w-3xl">
            {hub.intro}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/convert"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs btn-duo-accent"
            >
              <span>Open Universal Converter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={hub.guidePath}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs btn-duo-secondary"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{hub.guideLabel}</span>
            </Link>
          </div>
        </header>

        {/* Supported Formats Grid */}
        <section className="rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-ink tracking-tight mb-4">
            Supported formats in this category
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {hub.formats.map((ext) => (
              <Link
                key={ext}
                to={`/convert?from=${encodeURIComponent(ext)}`}
                className="font-mono text-xs font-bold uppercase px-3 py-1.5 rounded-xl bg-surface-subtle border-2 border-line text-ink hover:border-accent hover:text-accent transition-colors"
              >
                .{ext}
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Dedicated Converters */}
        {featuredPages.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
              Popular conversion tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredPages.map((page) => (
                <Link
                  key={page.slug}
                  to={page.path}
                  className="group rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-5 hover:border-accent/50 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-accent">
                      .{page.from} → .{page.to}
                    </span>
                    <h3 className="text-base font-extrabold text-ink mt-1.5 group-hover:text-accent transition-colors">
                      {page.h1}
                    </h3>
                    <p className="text-xs text-muted mt-1.5 leading-relaxed text-pretty">
                      {page.intro}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-ink group-hover:text-accent transition-colors">
                    <span>Convert now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Explore Other Categories */}
        <section className="pt-4 border-t-2 border-line space-y-4">
          <h2 className="text-lg font-extrabold text-ink tracking-tight">
            Other converter categories
          </h2>
          <div className="flex flex-wrap gap-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                to={other.path}
                className="px-4 py-2 rounded-xl bg-surface border-2 border-line text-xs font-bold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                {other.h1}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default CategoryHubPage;
