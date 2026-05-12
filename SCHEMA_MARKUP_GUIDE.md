<!--
SCHEMA MARKUP REFERENCE GUIDE
Udhaya Industries - All JSON-LD Schema Implemented
-->

# Complete Schema Markup Reference Guide

## Overview

Schema markup (JSON-LD) is structured data that helps Google understand your business, services, and content.
It's CRITICAL for local SEO ranking.

---

## SCHEMA MARKUP IMPLEMENTED IN YOUR WEBSITE

### 1. LOCAL BUSINESS SCHEMA (Homepage)

**Location:** index.html  
**Purpose:** Tells Google about your business location and basic information

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Udhaya Industries",
  "url": "https://udhayaindustries.com",
  "description": "Premium precision engineering and CNC machining...",
  "image": "https://udhayaindustries.com/logo.jpg",
  "telephone": "+91-96007-41918",
  "email": "info@udhayaindustries.com",
  "type": "ManufacturingBusiness",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "SIDCO Industrial Estate",
    "addressLocality": "Hosur",
    "addressRegion": "Tamil Nadu",
    "postalCode": "635110",
    "addressCountry": "IN"
  },
  "areaServed": { "@type": "Country", "name": "India" },
  "openingHours": ["Mo-Sa 09:00-19:00"],
  "foundingDate": "1995"
}
```

✅ Helps Google understand:

- Your physical location
- Business type
- Contact information
- Service area
- Operating hours

---

### 2. ORGANIZATION SCHEMA (Homepage)

**Location:** index.html  
**Purpose:** Defines your organization and contact points

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Udhaya Industries",
  "url": "https://udhayaindustries.com",
  "logo": "https://udhayaindustries.com/logo.jpg",
  "description": "Precision engineering & manufacturing excellence since 1995",
  "sameAs": [
    "https://linkedin.com/company/udhaya-industries",
    "https://facebook.com/udhayaindustries",
    "https://twitter.com/udhayaindustries",
    "https://instagram.com/udhayaindustries"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "telephone": "+91-96007-41918",
    "email": "info@udhayaindustries.com",
    "areaServed": "IN"
  }
}
```

✅ Helps Google understand:

- Organization details
- Social media presence
- Contact information
- Service area

---

### 3. SERVICE SCHEMA (Services Page)

**Location:** services.html  
**Purpose:** Describes the services you offer

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "offers": [
    {
      "@type": "Service",
      "name": "CNC Machining",
      "description": "Ultra-precision multi-axis CNC turning, milling, and grinding"
    },
    {
      "@type": "Service",
      "name": "Metal Fabrication",
      "description": "Heavy-duty metal fabrication and welding services"
    },
    {
      "@type": "Service",
      "name": "Aerospace Components",
      "description": "AS9100 certified aerospace parts manufacturing"
    },
    {
      "@type": "Service",
      "name": "Design Engineering",
      "description": "3D CAD modeling, FEA simulation, and mechanical design"
    }
  ]
}
```

✅ Helps Google understand:

- Service offerings
- Service descriptions
- Expertise areas

---

### 4. CONTACT SCHEMA (Contact Page)

**Location:** contact.html  
**Purpose:** Provides detailed contact information

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "telephone": "+91-96007-41918",
    "email": "info@udhayaindustries.com",
    "areaServed": "IN",
    "availableLanguage": "en"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "19:00"
  }
}
```

✅ Helps Google understand:

- Primary contact methods
- Business hours
- Languages spoken
- Service areas

---

### 5. ABOUT PAGE SCHEMA (About Page)

**Location:** about.html  
**Purpose:** Describes company organization, founding, and team

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Udhaya Industries",
  "url": "https://udhayaindustries.com",
  "description": "Precision engineering and manufacturing excellence since 1995",
  "foundingDate": "1995",
  "address": {
    /* Full address object */
  },
  "founder": [
    { "@type": "Person", "name": "Venkatesan" },
    { "@type": "Person", "name": "Radhakrishnan" }
  ],
  "employees": { "@type": "QuantitativeValue", "minValue": "100" }
}
```

✅ Helps Google understand:

- Company history
- Founding date
- Leadership team
- Company size

---

### 6. PRODUCTS SCHEMA (Products Page)

**Location:** products.html  
**Purpose:** Describes your product offerings

```json
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Udhaya Industries Product Catalog",
  "description": "Precision-engineered products for aerospace, automotive, and industrial applications",
  "url": "https://udhayaindustries.com/products.html",
  "publisher": {
    "@type": "Organization",
    "name": "Udhaya Industries",
    "url": "https://udhayaindustries.com"
  }
}
```

✅ Helps Google understand:

- Product collection
- Product categories
- Product area served

---

## HOW TO VERIFY SCHEMA MARKUP

### Method 1: Google's Rich Results Test

1. Go to: https://search.google.com/test/rich-results
2. Enter your URL or paste HTML code
3. Click "Test HTML"
4. Check that all schema items are valid

### Method 2: Schema.org Validation

1. Go to: https://validator.schema.org/
2. Paste your HTML code
3. Verify no errors or warnings

### Method 3: Google Search Console

1. Go to Search Console
2. Click "Enhancements" section
3. Check for any schema errors
4. Fix invalid markup

---

## SCHEMA MARKUP BENEFITS FOR LOCAL SEO

| Schema Type   | SEO Benefit                     | Local Search Impact |
| ------------- | ------------------------------- | ------------------- |
| LocalBusiness | Rich snippets in search         | ⭐⭐⭐⭐⭐ HIGHEST  |
| Organization  | Knowledge panel information     | ⭐⭐⭐⭐ HIGH       |
| Service       | Service cards in search results | ⭐⭐⭐⭐ HIGH       |
| Contact       | Contact information display     | ⭐⭐⭐⭐ HIGH       |
| PostalAddress | Local search positioning        | ⭐⭐⭐⭐⭐ HIGHEST  |

---

## ADVANCED SCHEMA MARKUP (Optional but Recommended)

### To enhance further, consider adding:

#### 1. AGGREGATE RATING SCHEMA (Once you have reviews)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "47",
    "bestRating": "5",
    "worstRating": "1"
  }
}
```

**Why:** Shows star ratings in search results, increases CTR by 15-25%

#### 2. FAQS WITH SCHEMA (Homepage already has)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What makes Udhaya Industries the best precision engineering company in Hosur?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Udhaya Industries has been a leader in precision engineering and CNC machining in Hosur..."
      }
    }
  ]
}
```

**Why:** FAQs appear as accordion in search results, increases engagement

#### 3. BREADCRUMB SCHEMA (For easy navigation)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://udhayaindustries.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://udhayaindustries.com/services.html"
    }
  ]
}
```

**Why:** Better indexing and user navigation in search results

---

## COMMON SCHEMA MARKUP MISTAKES TO AVOID

❌ **WRONG:** Using plain HTML without schema markup

```html
<div class="business-info">
  <h1>Udhaya Industries</h1>
  <p>Located in Hosur</p>
</div>
```

✅ **CORRECT:** Using JSON-LD schema markup in <head>

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Udhaya Industries",
  "address": {
    /* address object */
  }
}
```

---

❌ **WRONG:** Incorrect schema type

- Using "Company" instead of "LocalBusiness" for location-based ranking
- Using "Product" for services

✅ **CORRECT:** Match schema type to business type

- Manufacturing = "LocalBusiness" + "ManufacturingBusiness"
- Services = "Service" type within LocalBusiness

---

❌ **WRONG:** Missing required fields

```json
{
  "@type": "LocalBusiness",
  "name": "Udhaya Industries"
  // Missing: address, telephone, etc.
}
```

✅ **CORRECT:** Include all required fields

```json
{
  "@type": "LocalBusiness",
  "name": "Udhaya Industries",
  "address": {
    /* full address */
  },
  "telephone": "+91-96007-41918",
  "url": "https://udhayaindustries.com"
}
```

---

## MONITORING SCHEMA PERFORMANCE

### In Google Search Console:

1. Go to "Enhancements" section
2. Look for:
   - Rich results (if showing)
   - Structured data coverage
   - Any errors/warnings
3. Fix errors immediately
4. Resubmit pages

### Track Impact:

- Before schema → After schema
- Click-through rates (CTR) in Search Console
- Average position improvements
- Rich result impressions

**Expected improvement:** 15-30% more visibility within 2-3 months

---

## IMPLEMENTATION CHECKLIST

- ✅ LocalBusiness schema added to homepage
- ✅ Organization schema added to homepage
- ✅ Service schema added to services page
- ✅ Contact schema added to contact page
- ✅ About page schema added
- ✅ Product collection schema added
- ✅ FAQ schema structure in place (already on homepage)
- [ ] Test with Google Rich Results Test (DO THIS NEXT)
- [ ] Monitor in Search Console (DO THIS AFTER INDEXING)

---

## NEXT STEPS

1. **Verify all schema markup** using Google Rich Results Test
2. **Submit sitemap** to Google Search Console
3. **Monitor performance** weekly in Google Search Console
4. **Add ratings schema** once you get customer reviews
5. **Update schema** if business information changes

---

**Schema markup is your competitive advantage - Google loves structured data! 🚀**
