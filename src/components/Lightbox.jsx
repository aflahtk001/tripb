import { createContext, useContext, useEffect, useRef, useState } from 'react';

const LightboxContext = createContext({ openLightbox: () => {} });

export function useLightbox() {
  return useContext(LightboxContext);
}

export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal();
    else if (!item && dialog.open) dialog.close();
  }, [item]);

  return (
    <LightboxContext.Provider value={{ openLightbox: (src, alt = '') => setItem({ src, alt }) }}>
      {children}
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={(e) => {
          if (e.target.tagName !== 'IMG') setItem(null);
        }}
        onClose={() => setItem(null)}
      >
        <button type="button" aria-label="Close" onClick={() => setItem(null)}>
          ✕
        </button>
        <img src={item?.src} alt={item?.alt || ''} />
      </dialog>
    </LightboxContext.Provider>
  );
}
