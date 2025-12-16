import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  const handleLinkClick = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const links = document.querySelectorAll('a');
    links.forEach(link => link.addEventListener('click', handleLinkClick));
    return () => {
      links.forEach(link => link.removeEventListener('click', handleLinkClick));
    };
  }, []);
}