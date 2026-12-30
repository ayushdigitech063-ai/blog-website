function stripHtml(html = '') {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function getStatusMeta(score) {
  if (score >= 90) return { status: 'Excellent', statusColor: '#16a34a' };
  if (score >= 80) return { status: 'Very Good', statusColor: '#84cc16' };
  if (score >= 60) return { status: 'Good', statusColor: '#eab308' };
  if (score >= 40) return { status: 'Needs Improvement', statusColor: '#f97316' };
  return { status: 'Poor', statusColor: '#ef4444' };
}

function toCriterionStatus(earned, max) {
  if (earned >= max) return 'completed';
  if (earned > 0) return 'partial';
  return 'missing';
}

export function calculateSeoScore({
  title = '',
  seoTitle = '',
  metaDescription = '',
  suggestedSlug = '',
  focusKeyword = '',
  shortDescription = '',
  content = '',
  hasFeaturedImage = false,
  featuredImageAlt = '',
} = {}) {
  const kw = focusKeyword.trim().toLowerCase();
  const hasKw = kw.length > 0;
  const plainContent = stripHtml(content);
  const words = plainContent ? plainContent.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const first100Words = words.slice(0, 100).join(' ').toLowerCase();

  const effectiveTitle = (title || seoTitle || '').trim();
  const cleanSeoTitle = seoTitle.trim();
  const cleanMetaDesc = metaDescription.trim();
  const cleanSlug = suggestedSlug.trim();
  const cleanExcerpt = shortDescription.trim();

  // 1. Blog Title Optimization (10 pts)
  let titlePts = 0;
  let titleTip = '';
  if (!effectiveTitle) {
    titleTip = 'Add a blog title or SEO title.';
  } else {
    titlePts += 3;
    if (effectiveTitle.length >= 30 && effectiveTitle.length <= 60) {
      titlePts += 4;
    } else if (effectiveTitle.length < 30) {
      titleTip = 'Make your title longer (recommended 30–60 characters).';
    } else {
      titleTip = 'Shorten your title to 60 characters or less.';
    }
    if (hasKw && effectiveTitle.toLowerCase().includes(kw)) {
      titlePts += 3;
    } else if (hasKw && !titleTip) {
      titleTip = 'Include the focus keyword in your title.';
    }
  }

  // 2. Meta Title Optimization (10 pts)
  let metaTitlePts = 0;
  let metaTitleTip = '';
  if (!cleanSeoTitle) {
    metaTitleTip = 'Add an SEO meta title.';
  } else {
    metaTitlePts += 3;
    if (cleanSeoTitle.length >= 30 && cleanSeoTitle.length <= 60) {
      metaTitlePts += 4;
    } else {
      metaTitleTip = 'Optimize meta title length to 30–60 characters.';
    }
    if (hasKw && cleanSeoTitle.toLowerCase().includes(kw)) {
      metaTitlePts += 3;
    } else if (hasKw && !metaTitleTip) {
      metaTitleTip = 'Include the focus keyword in your meta title.';
    }
  }

  // 3. Meta Description Optimization (15 pts)
  let metaDescPts = 0;
  let metaDescTip = '';
  if (!cleanMetaDesc) {
    metaDescTip = 'Add a meta description.';
  } else {
    metaDescPts += 5;
    if (cleanMetaDesc.length >= 120 && cleanMetaDesc.length <= 160) {
      metaDescPts += 5;
    } else {
      metaDescTip = 'Optimize meta description length to 120–160 characters.';
    }
    if (hasKw && cleanMetaDesc.toLowerCase().includes(kw)) {
      metaDescPts += 5;
    } else if (hasKw && !metaDescTip) {
      metaDescTip = 'Include the focus keyword in your meta description.';
    }
  }

  // 4. URL Slug Optimization (10 pts)
  let slugPts = 0;
  let slugTip = '';
  if (!cleanSlug) {
    slugTip = 'Add an SEO-friendly URL slug.';
  } else {
    const validSlug = /^[a-z0-9-]+$/.test(cleanSlug) && cleanSlug.length <= 75;
    slugPts += validSlug ? 6 : 3;
    if (!validSlug) {
      slugTip = 'Use lowercase letters, hyphens, and keep the slug concise.';
    }
    if (hasKw && cleanSlug.includes(kw.replace(/\s+/g, '-'))) {
      slugPts += 4;
    } else if (hasKw && !slugTip) {
      slugTip = 'Include the focus keyword in the URL slug.';
    }
  }

  // 5. Focus Keyword Availability (5 pts)
  const kwPts = hasKw ? 5 : 0;
  const kwTip = hasKw ? '' : 'Add a focus keyword.';

  // 6. Focus Keyword Placement (15 pts - 3 pts each)
  let placementPts = 0;
  const missingPlacements = [];
  if (hasKw) {
    if (effectiveTitle.toLowerCase().includes(kw)) placementPts += 3;
    else missingPlacements.push('title');

    if (cleanSeoTitle.toLowerCase().includes(kw)) placementPts += 3;
    else missingPlacements.push('meta title');

    if (cleanMetaDesc.toLowerCase().includes(kw)) placementPts += 3;
    else missingPlacements.push('meta description');

    if (cleanSlug.includes(kw.replace(/\s+/g, '-'))) placementPts += 3;
    else missingPlacements.push('URL slug');

    if (first100Words.includes(kw)) placementPts += 3;
    else missingPlacements.push('introduction');
  }
  const placementTip = !hasKw
    ? 'Add a focus keyword to check placement.'
    : missingPlacements.length > 0
      ? `Include the focus keyword in: ${missingPlacements.join(', ')}.`
      : '';

  // 7. Blog Excerpt / Summary (5 pts)
  let excerptPts = 0;
  let excerptTip = '';
  if (!cleanExcerpt) {
    excerptTip = 'Add a short description / excerpt.';
  } else {
    excerptPts += 2;
    if (cleanExcerpt.length >= 150 && cleanExcerpt.length <= 200) {
      excerptPts += 2;
    } else {
      excerptTip = 'Aim for 150–200 characters in your short description.';
    }
    if (hasKw && cleanExcerpt.toLowerCase().includes(kw)) {
      excerptPts += 1;
    }
  }

  // 8. Blog Content Length (10 pts)
  let lengthPts = 0;
  let lengthTip = '';
  if (wordCount >= 1000) lengthPts = 10;
  else if (wordCount >= 600) {
    lengthPts = 8;
    lengthTip = 'Expand content to 1000+ words for maximum depth.';
  } else if (wordCount >= 300) {
    lengthPts = 5;
    lengthTip = 'Increase blog content word count (aim for 600–1000+ words).';
  } else if (wordCount >= 1) {
    lengthPts = 2;
    lengthTip = 'Blog content is too short; aim for at least 600 words.';
  } else {
    lengthTip = 'Add blog content.';
  }

  // 9. Heading Structure (10 pts)
  const h2Count = (content.match(/<h2[\s>]/gi) || []).length;
  const h3Count = (content.match(/<h3[\s>]/gi) || []).length;
  let headingPts = 0;
  let headingTip = '';
  if (h2Count >= 1) headingPts += 5;
  if (h2Count >= 2) headingPts += 3;
  if (h3Count >= 1) headingPts += 2;
  if (h2Count < 2) {
    headingTip = 'Add at least two H2 headings to structure your article.';
  } else if (h3Count < 1) {
    headingTip = 'Add at least one H3 subheading for better readability.';
  }

  // 10. Image Alt Text (5 pts)
  const imgTags = content.match(/<img\b[^>]*>/gi) || [];
  const missingAltInContent = imgTags.some(
    (tag) => !/alt\s*=\s*["'][^"']+["']/i.test(tag)
  );
  let altPts = 5;
  let altTip = '';
  if (missingAltInContent) {
    altPts = 2;
    altTip = 'Add descriptive alt text to all images inside your blog content.';
  } else if (hasFeaturedImage && !featuredImageAlt.trim() && imgTags.length === 0) {
    altPts = 5;
  }

  // 11. Keyword Density (5 pts)
  let density = 0;
  let densityPts = 0;
  let densityTip = '';
  if (hasKw && wordCount > 0) {
    const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matches = plainContent.toLowerCase().match(new RegExp(`\\b${escapedKw}\\b`, 'g')) || [];
    const kwWords = kw.split(/\s+/).length;
    density = Number((((matches.length * kwWords) / wordCount) * 100).toFixed(2));
    if (density >= 0.5 && density <= 2.5) {
      densityPts = 5;
    } else if (density > 2.5) {
      densityPts = 2;
      densityTip = 'Reduce excessive focus keyword repetition (aim for 0.5%–2.5%).';
    } else {
      densityPts = matches.length > 0 ? 3 : 0;
      densityTip = 'Use your focus keyword naturally a few more times in the content.';
    }
  } else if (!hasKw) {
    densityTip = 'Add a focus keyword to measure keyword density.';
  }

  const criteria = [
    { id: 'blog-title', label: 'Blog Title', earnedPoints: titlePts, maxPoints: 10, status: toCriterionStatus(titlePts, 10), suggestion: titleTip },
    { id: 'meta-title', label: 'Meta Title', earnedPoints: metaTitlePts, maxPoints: 10, status: toCriterionStatus(metaTitlePts, 10), suggestion: metaTitleTip },
    { id: 'meta-description', label: 'Meta Description', earnedPoints: metaDescPts, maxPoints: 15, status: toCriterionStatus(metaDescPts, 15), suggestion: metaDescTip },
    { id: 'url-slug', label: 'URL Slug', earnedPoints: slugPts, maxPoints: 10, status: toCriterionStatus(slugPts, 10), suggestion: slugTip },
    { id: 'focus-keyword', label: 'Focus Keyword', earnedPoints: kwPts, maxPoints: 5, status: toCriterionStatus(kwPts, 5), suggestion: kwTip },
    { id: 'keyword-placement', label: 'Keyword Placement', earnedPoints: placementPts, maxPoints: 15, status: toCriterionStatus(placementPts, 15), suggestion: placementTip },
    { id: 'excerpt', label: 'Blog Excerpt', earnedPoints: excerptPts, maxPoints: 5, status: toCriterionStatus(excerptPts, 5), suggestion: excerptTip },
    { id: 'content-length', label: 'Blog Content', earnedPoints: lengthPts, maxPoints: 10, status: toCriterionStatus(lengthPts, 10), suggestion: lengthTip },
    { id: 'heading-structure', label: 'Heading Structure', earnedPoints: headingPts, maxPoints: 10, status: toCriterionStatus(headingPts, 10), suggestion: headingTip },
    { id: 'image-alt', label: 'Image Alt Text', earnedPoints: altPts, maxPoints: 5, status: toCriterionStatus(altPts, 5), suggestion: altTip },
    { id: 'keyword-density', label: 'Keyword Density', earnedPoints: densityPts, maxPoints: 5, status: toCriterionStatus(densityPts, 5), suggestion: densityTip },
  ];

  const totalScore = Math.min(
    100,
    Math.max(0, criteria.reduce((sum, item) => sum + item.earnedPoints, 0))
  );
  const { status, statusColor } = getStatusMeta(totalScore);
  const suggestions = criteria
    .filter((c) => c.status !== 'completed' && c.suggestion)
    .map((c) => c.suggestion);

  return {
    totalScore,
    maxScore: 100,
    status,
    statusColor,
    criteria,
    suggestions,
    wordCount,
    keywordDensity: density,
  };
}
