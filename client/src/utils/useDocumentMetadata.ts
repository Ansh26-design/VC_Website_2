import { useEffect } from 'react';

export interface MetadataProps {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
  urlPath?: string;
  path?: string;
  schema?: object;
}

export function useDocumentMetadata(props?: MetadataProps) {
  useEffect(() => {
    if (!props || !props.title) return;
    const { title, description, keywords, image, urlPath, path, schema } = props;
    const fullTitle = title.includes('VisCommerce') ? title : `${title} | VisCommerce`;
    
    // Set dynamic page title
    document.title = fullTitle;

    // Helper to set or update meta tag in the head
    const setMetaTag = (attributeName: string, attributeValue: string, content: string) => {
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Set dynamic title tags
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('name', 'twitter:title', fullTitle);

    // Set dynamic meta description
    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    // Set keywords
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    // Set social preview image tags
    const previewImage = image || 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/website_social_media/VisCommerce_social_preview.png';
    setMetaTag('property', 'og:image', previewImage);
    setMetaTag('name', 'twitter:image', previewImage);

    // Set dynamic URLs
    const effectivePath = urlPath || path;
    const currentUrl = effectivePath 
      ? `https://viscommerce.com${effectivePath.startsWith('/') ? '' : '/'}${effectivePath}`
      : window.location.href;
    setMetaTag('property', 'og:url', currentUrl);

    // Set Twitter card layout
    setMetaTag('name', 'twitter:card', 'summary_large_image');

    // Set dynamic canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // Set or update dynamic Schema.org JSON-LD
    let schemaScript = document.getElementById('route-schema-jsonld') as HTMLScriptElement | null;
    if (schema) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'route-schema-jsonld';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema);
    } else if (schemaScript) {
      schemaScript.remove();
    }

  }, [props]);
}
