const pageLink = `{title, "slug": slug.current, "parentSlug": parent->slug.current, language}`;

const office = `{name, address, directionsLink, mapEmbed}`;

const testimonial = `{
  clientName,
  "title": coalesce(title[$language], title.en),
  "quote": coalesce(quote[$language], quote.en)
}`;

// Main page: /{slug}/ -> no parent. Sub-page: /{parent}/{slug}/ -> parent slug must match.
export const practiceAreaPageQuery = `{
  "page": *[
    _type == "practiceArea"
    && slug.current == $slug
    && language == $language
    && select($parentSlug == "" => !defined(parent), parent->slug.current == $parentSlug)
  ][0]{
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    language,
    hero,
    "introText": pt::text(hero.intro),
    showToc,
    body[]{
      ...,
      _type == "testimonialsBlock" => {
        "testimonials": testimonials[]->${testimonial}
      }
    },
    "parent": parent->${pageLink},
    "reviewedBy": reviewedBy->{name, "slug": slug.current},
    lastUpdated,
    "office": office->${office},
    "relatedPages": relatedPages[]->${pageLink},
    seo
  },
  "settings": *[_id == "siteSettings"][0]{
    bottomCtaText,
    "defaultOffice": defaultOffice->${office},
    "defaultRelatedPages": defaultRelatedPages[]->${pageLink}
  },
  "featuredTestimonials": *[_type == "testimonial" && featured == true] | order(_createdAt desc)[0...6]${testimonial},
  "fallbackRelatedPages": *[
    _type == "practiceArea" && language == $language && slug.current != $slug && !defined(parent)
  ] | order(title asc)[0...$fallbackCount]${pageLink}
}`;
