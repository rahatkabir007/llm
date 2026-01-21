import { useEffect } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";

export function useSectionScroll() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const target = params.get("section");
    if (!target) return;
    const el = document.getElementById(target);
    if (el) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [params]);

  const handleSectionClick = (
    sectionId: string,
    currentPath: string,
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);

    if (location.pathname === currentPath) {
      // Already on the page, just scroll smoothly
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        // Update URL without reload
        navigate(`${currentPath}?section=${encodeURIComponent(sectionId)}`, {
          replace: true,
        });
      }
    } else {
      // Navigate to page with section parameter
      navigate(`${currentPath}?section=${encodeURIComponent(sectionId)}`);
    }
  };

  return { handleSectionClick };
}
