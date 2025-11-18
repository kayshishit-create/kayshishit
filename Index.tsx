import { useState } from "react";
import { BookCover } from "@/components/BookCover";
import { BookPage } from "@/components/BookPage";
import { BookNavigation } from "@/components/BookNavigation";
import { TableOfContents } from "@/components/TableOfContents";
import { Bibliography } from "@/components/Bibliography";
import { bookPages } from "@/data/bookContent";

const Index = () => {
  const [showCover, setShowCover] = useState(true);
  const [currentPageId, setCurrentPageId] = useState(1);
  const [showTOC, setShowTOC] = useState(false);
  const [showBibliography, setShowBibliography] = useState(false);

  const currentPage = bookPages.find(p => p.id === currentPageId) || bookPages[0];

  const handleStart = () => {
    setShowCover(false);
  };

  const handlePrevious = () => {
    if (currentPageId > 1) {
      setCurrentPageId(currentPageId - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentPageId < bookPages.length) {
      setCurrentPageId(currentPageId + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageSelect = (pageId: number) => {
    setCurrentPageId(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showCover) {
    return <BookCover onStart={handleStart} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-accent/10 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <BookPage page={currentPage} totalPages={bookPages.length} />
        <BookNavigation
          currentPage={currentPageId}
          totalPages={bookPages.length}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onShowTOC={() => setShowTOC(true)}
          onShowBibliography={() => setShowBibliography(true)}
        />
      </div>

      {showTOC && (
        <TableOfContents
          pages={bookPages}
          currentPage={currentPageId}
          onPageSelect={handlePageSelect}
          onClose={() => setShowTOC(false)}
        />
      )}

      {showBibliography && (
        <Bibliography onClose={() => setShowBibliography(false)} />
      )}
    </div>
  );
};

export default Index;
