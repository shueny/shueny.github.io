import React, { useEffect } from 'react';
import { useLanguage, LanguageProvider } from '../contexts/LanguageContext';
import type { Language } from '../i18n/translations';
import { MULTILINGUAL_POSTS } from '../lib/multilingual-posts';

interface BlogLanguageSwitcherProps {
  slug: string;
  children: React.ReactNode;
}

const BlogLanguageSwitcherContent: React.FC<BlogLanguageSwitcherProps> = ({
  slug,
  children,
}) => {
  const { setLanguage } = useLanguage();

  useEffect(() => {
    const variants = MULTILINGUAL_POSTS[slug];
    if (!variants) return;

    // The URL decides the language of a translated post, so that the navbar
    // matches what the visitor is reading (also on a first visit or a shared link).
    const own = (['en', 'zh', 'de'] as const).find((key) => variants[key] === slug);
    if (own) setLanguage(own.toUpperCase() as Language);

    // Picking a language in the navbar goes to that variant of the post
    const handleLanguageChange = (e: Event) => {
      const picked = (e as CustomEvent<Language>).detail;
      const target = variants[picked.toLowerCase() as keyof typeof variants];
      if (target && target !== slug) window.location.href = `/blog/${target}/`;
    };
    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, [slug]);

  return <>{children}</>;
};

const BlogLanguageSwitcher: React.FC<BlogLanguageSwitcherProps> = (props) => (
  <LanguageProvider>
    <BlogLanguageSwitcherContent {...props} />
  </LanguageProvider>
);

export default BlogLanguageSwitcher;
