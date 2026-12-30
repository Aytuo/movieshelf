import DiscoverLayout from '@/components/discover/discover-layout';
import DiscoverPagination from '@/components/discover/discover-pagination';
import MediaGrid from '@/components/media/media-grid';
import EmptyState from '@/components/ui/empty-state';
import { requireSession } from '@/lib/auth/require-session';
import { parseDiscoverFilters } from '@/lib/discover/parse-filters';
import { discoverForUser } from '@/lib/services/discover-service';
import { cn } from '@/lib/utils';
import type { DiscoverFilters as DiscoverFiltersType } from '@/types';
import { SearchX } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';

function FilterChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground">
      {label}
    </span>
  );
}

function EmptyDiscoverState({
  emptyAfterShelfFilter,
  canGoNext,
}: {
  emptyAfterShelfFilter: boolean;
  canGoNext: boolean;
}) {
  const title = emptyAfterShelfFilter
    ? 'No new titles on this page'
    : 'Nothing matched those filters';

  const description = emptyAfterShelfFilter
    ? canGoNext
      ? 'All titles on this page are already on your shelf. Try the next page to find more.'
      : 'All titles on this page are already on your shelf. There are no more pages to browse with these filters.'
    : 'Try relaxing one or two filters and explore again.';

  return (
    <div className="rounded-2xl p-12 surface">
      <EmptyState
        icon={SearchX}
        title={title}
        description={description}
        action={
          <Link
            href="/discover"
            className="inline-flex rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface-hover"
          >
            Clear everything
          </Link>
        }
      />
    </div>
  );
}

function hasActiveDiscoverFilters(filters: DiscoverFiltersType) {
  return Boolean(
    filters.genre ||
    filters.yearFrom ||
    filters.yearTo ||
    filters.minRating !== undefined ||
    filters.maxRating !== undefined ||
    filters.minRuntime !== undefined ||
    filters.maxRuntime !== undefined ||
    filters.minVoteCount !== undefined ||
    filters.language ||
    filters.sortBy !== 'popularity.desc' ||
    filters.hideOnShelf
  );
}

function toURLSearchParams(params: Awaited<DiscoverPageProps['searchParams']>) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      searchParams.set(key, value);
    }
  }

  return searchParams;
}

type DiscoverPageProps = {
  searchParams: Promise<{
    type?: string;
    genre?: string;
    yearFrom?: string;
    yearTo?: string;
    rating?: string;
    runtime?: string;
    language?: string;
    sort?: string;
    page?: string;
    hideOnShelf?: string;
  }>;
};

export const metadata: Metadata = {
  title: 'Discover',
  description:
    'Explore movies and TV series with filters for genre, rating, year, runtime and more.',
};

const DiscoverPage = async ({ searchParams }: DiscoverPageProps) => {
  const session = await requireSession();

  const params = await searchParams;

  const filterParams = toURLSearchParams(params);
  const filters = parseDiscoverFilters(filterParams);

  const originalQuery = filterParams.toString();
  const canonicalParams = new URLSearchParams(originalQuery);

  if (filters.yearFrom !== undefined) {
    canonicalParams.set('yearFrom', String(filters.yearFrom));
  } else {
    canonicalParams.delete('yearFrom');
  }

  if (filters.yearTo !== undefined) {
    canonicalParams.set('yearTo', String(filters.yearTo));
  } else {
    canonicalParams.delete('yearTo');
  }

  if (canonicalParams.toString() !== originalQuery) {
    // Invalid filter values change the effective query, so restart at page 1.
    canonicalParams.delete('page');

    const query = canonicalParams.toString();

    redirect(query ? `/discover?${query}` : '/discover');
  }

  const result = await discoverForUser(session.user.id, filters);

  if (params.page !== undefined && Number(params.page) !== result.page) {
    const canonicalParams = toURLSearchParams(params);

    if (result.page === 1) {
      canonicalParams.delete('page');
    } else {
      canonicalParams.set('page', String(result.page));
    }

    const query = canonicalParams.toString();

    redirect(query ? `/discover?${query}` : '/discover');
  }

  const isMovie = filters.type === 'movie';

  const mediaLabel = isMovie ? 'movies' : 'TV series';

  const hasFilters = hasActiveDiscoverFilters(filters);

  return (
    <main className="container-content py-12 lg:py-16">
      {/* Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Discover</p>

          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Discover {mediaLabel}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Explore {mediaLabel}, browse genres, and find something that
            deserves a place on your shelf.
          </p>
        </div>
      </div>

      <section className="py-10 lg:py-14">
        {/* Media type */}
        <div className="mb-6 flex gap-2">
          <Link
            href="/discover"
            className={cn(
              'rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
              isMovie
                ? 'border-primary/30 bg-primary-muted text-primary'
                : 'border-border bg-surface text-muted-foreground hover:bg-surface-hover hover:text-foreground'
            )}
          >
            Movies
          </Link>

          <Link
            href="/discover?type=tv"
            className={cn(
              'rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
              !isMovie
                ? 'border-primary/30 bg-primary-muted text-primary'
                : 'border-border bg-surface text-muted-foreground hover:bg-surface-hover hover:text-foreground'
            )}
          >
            TV Series
          </Link>
        </div>

        {/* Filters + results */}
        <DiscoverLayout>
          <>
            <div className="mb-6">
              {hasFilters && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Filters active:
                  </span>

                  {filters.genre !== undefined && <FilterChip label="Genre" />}

                  {filters.yearFrom !== undefined && (
                    <FilterChip label={`From ${filters.yearFrom}`} />
                  )}

                  {filters.yearTo !== undefined && (
                    <FilterChip label={`Until ${filters.yearTo}`} />
                  )}

                  {filters.minRating !== undefined && (
                    <FilterChip
                      label={`${filters.minRating.toFixed(1)}+ rating`}
                    />
                  )}

                  {filters.maxRating !== undefined && (
                    <FilterChip
                      label={`Up to ${filters.maxRating.toFixed(1)} rating`}
                    />
                  )}

                  {filters.maxRuntime !== undefined && (
                    <FilterChip label={`Up to ${filters.maxRuntime} min`} />
                  )}

                  {filters.language && (
                    <FilterChip label={filters.language.toUpperCase()} />
                  )}

                  {filters.hideOnShelf && <FilterChip label="Hide on shelf" />}
                </div>
              )}

              <p className="mt-4 text-xs text-muted-foreground">
                Up to {result.totalResults.toLocaleString()}{' '}
                {filters.type === 'movie' ? 'movies' : 'TV series'} accessible
                through TMDB
                {filters.hideOnShelf
                  ? ' before excluding titles on your shelf'
                  : ''}
              </p>
            </div>

            {result.media.length > 0 ? (
              <MediaGrid media={result.media} />
            ) : (
              <EmptyDiscoverState
                emptyAfterShelfFilter={result.emptyAfterShelfFilter ?? false}
                canGoNext={result.canGoNext ?? result.page < result.totalPages}
              />
            )}

            {(result.media.length > 0 || filters.hideOnShelf) && (
              <DiscoverPagination
                page={result.page}
                totalPages={result.totalPages}
                totalPagesKnown={result.totalPagesKnown ?? true}
                canGoNext={result.canGoNext}
              />
            )}
          </>
        </DiscoverLayout>
      </section>
    </main>
  );
};

export default DiscoverPage;
