type AggregateRatingJsonLd = {
  "@type": "AggregateRating";
  ratingValue: number;
  ratingCount: number;
  bestRating: number;
  worstRating: number;
};

function parseSchemaRatingValue(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value.trim());
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > 5) {
    return undefined;
  }

  return parsed;
}

function parseSchemaRatingCount(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value.trim());
  if (!Number.isInteger(parsed) || parsed < 1) {
    return undefined;
  }

  return parsed;
}

export function getConfiguredAggregateRating(): AggregateRatingJsonLd | undefined {
  const ratingValue = parseSchemaRatingValue(process.env.NEXT_PUBLIC_SCHEMA_RATING_VALUE);
  const ratingCount = parseSchemaRatingCount(process.env.NEXT_PUBLIC_SCHEMA_RATING_COUNT);

  if (ratingValue === undefined || ratingCount === undefined) {
    return undefined;
  }

  return {
    "@type": "AggregateRating",
    ratingValue,
    ratingCount,
    bestRating: 5,
    worstRating: 1,
  };
}
