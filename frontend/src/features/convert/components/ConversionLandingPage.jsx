import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, FileCheck2, HelpCircle, ShieldAlert } from 'lucide-react';
import {
  CONVERSION_PAGE_BY_SLUG,
} from '../../../core/seo/seoRoutes';
import NotFoundPage from '../../../shared/components/NotFoundPage';
import ConvertFile from './ConvertFile';

const ConversionLandingPage = () => {
  const { slug } = useParams();
  const page = slug ? CONVERSION_PAGE_BY_SLUG[slug.toLowerCase()] : null;

  if (!page) {
    return <NotFoundPage />;
  }

  const relatedPages = page.relatedSlugs
    .map((relatedSlug) => CONVERSION_PAGE_BY_SLUG[relatedSlug])
    .filter(Boolean);

  return (
    <main className="bg-paper text-ink">
      {/* Breadcrumb bar */}
      <nav
        aria-label="Breadcrumb"
        className="border-b-2 border-line bg-surface px-4 sm:px-6 lg:px-8 py-3"
      >
        <ol className="max-w-7xl mx-auto flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted">
          <li>
            <Link to="/" className="hover:text-accent transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-subtle" />
          </li>
          <li>
            <Link
              to={`/converters/${page.category}`}
              className="hover:text-accent transition-colors"
            >
              {page.categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-subtle" />
          </li>
          <li aria-current="page" className="font-mono text-ink uppercase">
            {page.from} to {page.to}
          </li>
        </ol>
      </nav>

      {/* Interactive Converter (owns the single H1 on this page) */}
      <ConvertFile
        initialFrom={page.from}
        initialTo={page.to}
        heading={page.h1}
        subtitle={page.intro}
        embedded
      />

      {/* Structured SEO Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Steps + Supported Formats */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight text-balance mb-5">
              How to convert {page.from.toUpperCase()} to {page.to.toUpperCase()}
            </h2>
            <ol className="divide-y-2 divide-line">
              {page.steps.map((step, index) => (
                <li key={step} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-accent bg-accent-soft border-2 border-accent/30 rounded-lg px-2 py-1 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm text-muted leading-relaxed text-pretty">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-ink tracking-tight flex items-center gap-2 mb-4">
                <FileCheck2 className="w-5 h-5 text-accent shrink-0" />
                <span>Supported formats</span>
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="pb-3 border-b-2 border-line">
                  <dt className="text-xs font-bold uppercase tracking-wider text-subtle mb-1">
                    Input format
                  </dt>
                  <dd className="font-mono text-xs sm:text-sm font-semibold text-ink">
                    {page.supportedFormats.input}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-subtle mb-1">
                    Output format
                  </dt>
                  <dd className="font-mono text-xs sm:text-sm font-semibold text-ink">
                    {page.supportedFormats.output}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-5 border-t-2 border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2 mb-3">
                <ShieldAlert className="w-4 h-4 text-accent shrink-0" />
                <span>Conversion notes and limits</span>
              </h3>
              <ul className="space-y-2 text-sm text-muted leading-relaxed list-disc pl-5">
                {page.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-accent shrink-0" />
            <span>Frequently asked questions</span>
          </h2>
          <div className="divide-y-2 divide-line">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                <h3 className="text-base font-bold text-ink mb-2 text-balance">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted leading-relaxed text-pretty">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Conversion Tools & Format Guide */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
              Related conversion tools
            </h2>
            <Link
              to={page.guidePath}
              className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-dark transition-colors"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{page.guideLabel}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPages.map((related) => (
              <Link
                key={related.slug}
                to={related.path}
                className="group rounded-2xl bg-surface border-2 border-line border-b-[5px] border-b-line-strong p-5 hover:border-accent/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-accent">
                    .{related.from} → .{related.to}
                  </span>
                  <h3 className="text-base font-extrabold text-ink mt-1.5 group-hover:text-accent transition-colors">
                    {related.h1}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 leading-relaxed text-pretty">
                    {related.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-ink group-hover:text-accent transition-colors">
                  <span>Open converter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ConversionLandingPage;
