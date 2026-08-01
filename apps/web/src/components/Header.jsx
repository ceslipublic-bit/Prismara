import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Shield, Database, Activity, DollarSign, Heart, Globe, ChevronDown, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import UnifiedPaymentModal from '@/components/UnifiedPaymentModal.jsx';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  
  const langMenuRef = useRef(null);
  const mobileLangMenuRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();

  const handleNav = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isOutsideDesktop = langMenuRef.current && !langMenuRef.current.contains(event.target);
      const isOutsideMobile = mobileLangMenuRef.current && !mobileLangMenuRef.current.contains(event.target);
      
      if (isOutsideDesktop && isOutsideMobile) {
        setIsLanguageDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Temporarily hidden from navigation (temporary curation decision — routes remain intact):
  //   /creations, /archive, /network — part of Prismara's long-term vision, to be re-enabled later.
  // To restore, remove the `hiddenNavPaths` filter below (or the entries in that set).
  const hiddenNavPaths = new Set(['/creations', '/archive', '/network']);

  const desktopLinks = [
    { label: t('nav_home'), path: '/' },
    { label: t('nav_creations'), path: '/creations' },
    { label: t('nav_archive'), path: '/archive' },
    { label: t('nav_network'), path: '/network' },
    { label: t('nav_philosophy'), path: '/philosophy' },
    { label: t('nav_culture'), path: '/culture' }
  ].filter(link => !hiddenNavPaths.has(link.path));

  const adminLinks = [];
  if (currentUser?.role === 'admin') {
    adminLinks.push(
      { label: 'Status', path: '/music-library-status', icon: Activity },
      { label: 'Audit', path: '/music-library-audit', icon: Database },
      { label: 'Protection', path: '/music-library-protection', icon: Shield },
      { label: 'Pricing', path: '/admin/pricing', icon: DollarSign }
    );
  }

  const mobileLinks = [
    ...desktopLinks,
    { label: t('nav_mission'), path: '/our-mission' },
    ...adminLinks
  ];

  const languages = [
    { code: 'en', label: 'EN - English' },
    { code: 'de', label: 'DE - Deutsch' },
    { code: 'fr', label: 'FR - Français' },
    { code: 'it', label: 'IT - Italiano' },
    { code: 'es', label: 'ES - Español' },
    { code: 'pt', label: 'PT - Português' },
    { code: 'zh', label: 'ZH - 中文' },
    { code: 'hi', label: 'HI - हिन्दी' },
    { code: 'ja', label: 'JA - 日本語' },
    { code: 'ar', label: 'AR - العربية' },
    { code: 'el', label: 'EL - Ελληνικά' },
    { code: 'tr', label: 'TR - Türkçe' },
    { code: 'ru', label: 'RU - Русский' },
    { code: 'uk', label: 'UK - Українська' },
    { code: 'tl', label: 'TL - Tagalog' },
    { code: 'sw', label: 'SW - Kiswahili' }
  ];

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setIsLanguageDropdownOpen(false);
  };

  const handleDropdownToggle = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 h-20 flex items-center justify-between px-6 md:px-10 transition-all duration-300">
        <div 
          onClick={() => handleNav('/')} 
          className="text-2xl font-serif font-semibold tracking-widest cursor-pointer text-foreground hover:text-primary transition-colors flex items-center gap-3 shrink-0"
        >
          PRISMARA
        </div>
        
        <nav className="hidden lg:flex gap-8 items-center h-full">
          <div className="flex gap-6">
            {desktopLinks.map(link => {
              const isActive = location.pathname === link.path;
              return (
                <button 
                  key={link.path} 
                  onClick={() => handleNav(link.path)} 
                  className={`text-sm tracking-wide transition-colors flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-primary font-medium' 
                      : 'text-muted-foreground hover:text-foreground font-light'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
          
          <button 
            onClick={() => setIsPaymentModalOpen(true)}
            className="text-sm font-medium transition-all flex items-center gap-2 text-primary hover:text-primary-foreground hover:bg-primary border border-primary/20 px-4 py-2 rounded-full shrink-0"
          >
            <Heart className="w-4 h-4" />
            {t('nav_support')}
          </button>

          <div className="relative shrink-0" ref={langMenuRef}>
            <button
              onClick={handleDropdownToggle}
              className={`flex items-center gap-2 text-sm font-medium transition-colors px-3 py-2 rounded-md ${
                isLanguageDropdownOpen ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
              aria-label="Select language"
              aria-expanded={isLanguageDropdownOpen}
            >
              <Globe className="w-4 h-4" />
              <span className="w-6 text-center uppercase">{language}</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isLanguageDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLanguageDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200 p-1.5 max-h-[80vh] overflow-y-auto">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full px-4 py-2.5 text-sm text-left transition-colors rounded-lg flex items-center justify-between ${
                      language === lang.code 
                        ? 'bg-primary/10 text-primary font-bold active' 
                        : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                    }`}
                    dir={lang.code === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <span>{lang.label}</span>
                    {language === lang.code && <Check className="w-4 h-4 text-primary shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {adminLinks.length > 0 && (
            <div className="flex items-center gap-4 pl-6 border-l border-border/50">
              {adminLinks.map(link => {
                const isActive = location.pathname === link.path;
                const Icon = link.icon;
                return (
                  <button 
                    key={link.path} 
                    onClick={() => handleNav(link.path)} 
                    className={`text-sm font-medium transition-colors flex items-center gap-1.5 ${
                      isActive ? 'text-accent-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                    title={link.label}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    <span className="sr-only xl:not-sr-only">{link.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <div className="relative" ref={mobileLangMenuRef}>
            <button
              onClick={handleDropdownToggle}
              className={`p-2 transition-colors flex items-center gap-1.5 rounded-md ${
                isLanguageDropdownOpen ? 'text-foreground bg-secondary' : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-label="Select language"
              aria-expanded={isLanguageDropdownOpen}
            >
              <Globe className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase">{language}</span>
            </button>
            
            {isLanguageDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-2xl z-50 p-1.5 animate-in fade-in slide-in-from-top-2 max-h-[60vh] overflow-y-auto">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLanguageChange(lang.code);
                    }}
                    className={`w-full px-3 py-2 text-sm text-left transition-colors rounded-lg flex items-center justify-between ${
                      language === lang.code 
                        ? 'bg-primary/10 text-primary font-bold active' 
                        : 'text-muted-foreground hover:bg-secondary/50'
                    }`}
                    dir={lang.code === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <span>{lang.label}</span>
                    {language === lang.code && <Check className="w-4 h-4 text-primary shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/50 p-6 flex flex-col gap-2 shadow-2xl lg:hidden animate-in slide-in-from-top-2 max-h-[calc(100vh-5rem)] overflow-y-auto z-40">
            {mobileLinks.map(link => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;
              return (
                <button 
                  key={link.path} 
                  onClick={() => handleNav(link.path)} 
                  className={`text-left text-lg py-3 px-4 rounded-xl transition-colors flex items-center gap-3 ${
                    isActive ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-secondary/50 text-foreground font-light'
                  }`}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  {link.label}
                </button>
              );
            })}
            <button 
              onClick={() => {
                setIsMenuOpen(false);
                setIsPaymentModalOpen(true);
              }}
              className="text-left text-lg font-medium py-3 px-4 rounded-xl transition-colors flex items-center gap-3 bg-primary/10 text-primary mt-4"
            >
              <Heart className="w-5 h-5" />
              {t('nav_support_sanctuary')}
            </button>
          </div>
        )}
      </header>

      <UnifiedPaymentModal 
        isOpen={isPaymentModalOpen} 
        onClose={() => setIsPaymentModalOpen(false)} 
        track={null} 
      />
    </>
  );
};

export default Header;