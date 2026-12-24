"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const galleryImages = [
  {
    src: "/Images/house.webp",
    alt: "The farmhouse exterior",
    caption: "The farmhouse",
    sizes: "(max-width: 800px) 100vw, 60vw",
  },
  {
    src: "/Images/Peacocks.webp",
    alt: "Peacocks and vegetable gardens",
    caption: "Garden life",
    sizes: "(max-width: 800px) 50vw, 20vw",
  },
  {
    src: "/Images/Firecamp.webp",
    alt: "A bonfire area in the garden",
    caption: "Evenings by the fire",
    sizes: "(max-width: 800px) 50vw, 20vw",
  },
];

type SlideDirection = "next" | "previous";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [transitionFromIndex, setTransitionFromIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<SlideDirection | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeImage = activeIndex === null ? null : galleryImages[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeIndex !== null && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [activeIndex]);

  function showPreviousImage() {
    if (activeIndex === null || transitionFromIndex !== null) return;
    setTransitionFromIndex(activeIndex);
    setSlideDirection("previous");
    setActiveIndex((activeIndex - 1 + galleryImages.length) % galleryImages.length);
  }

  function showNextImage() {
    if (activeIndex === null || transitionFromIndex !== null) return;
    setTransitionFromIndex(activeIndex);
    setSlideDirection("next");
    setActiveIndex((activeIndex + 1) % galleryImages.length);
  }

  function finishSlide() {
    setTransitionFromIndex(null);
    setSlideDirection(null);
  }

  function closeCarousel() {
    setActiveIndex(null);
    finishSlide();
  }

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-heading">
      <div className="section-heading">
        <div>
          <p className="section-kicker">A glimpse of Ram&apos;s Nature Nest</p>
          <h2 id="gallery-heading">Life around the farmhouse</h2>
        </div>
        <p>Peaceful corners, local nature, and everyday moments worth keeping.</p>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <figure className={index === 0 ? "gallery-main" : undefined} key={image.src}>
            <button
              className="gallery-image-button"
              type="button"
              aria-haspopup="dialog"
              aria-label={`View image: ${image.caption}`}
              onClick={() => setActiveIndex(index)}
            >
              <Image src={image.src} alt={image.alt} fill sizes={image.sizes} />
            </button>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>

      {activeImage && activeIndex !== null && (
        <dialog
          className="gallery-lightbox"
          ref={dialogRef}
          aria-label="Image carousel"
          onClose={closeCarousel}
          onCancel={(event) => {
            event.preventDefault();
            event.currentTarget.close();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              event.currentTarget.close();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.currentTarget.close();
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              showPreviousImage();
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              showNextImage();
            }
          }}
        >
          <div className="gallery-lightbox-content">
            <div className="gallery-lightbox-toolbar">
              <p className="gallery-lightbox-count" aria-live="polite">
                {activeIndex + 1} / {galleryImages.length}
              </p>
              <button
                className="gallery-lightbox-close"
                type="button"
                aria-label="Close image carousel"
                onClick={() => dialogRef.current?.close()}
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="gallery-lightbox-stage">
              <button
                className="gallery-lightbox-nav gallery-lightbox-previous"
                type="button"
                aria-label="Previous image"
                onClick={showPreviousImage}
              >
                <span aria-hidden="true">‹</span>
              </button>
              {transitionFromIndex !== null && slideDirection && (
                <div
                  className={`gallery-lightbox-image gallery-slide-out-${slideDirection}`}
                  aria-hidden="true"
                >
                  <Image
                    src={galleryImages[transitionFromIndex].src}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 100vw, 90vw"
                  />
                </div>
              )}
              <div
                className={`gallery-lightbox-image${slideDirection ? ` gallery-slide-in-${slideDirection}` : ""}`}
                onAnimationEnd={finishSlide}
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 800px) 100vw, 90vw"
                />
              </div>
              <button
                className="gallery-lightbox-nav gallery-lightbox-next"
                type="button"
                aria-label="Next image"
                onClick={showNextImage}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
            <p className="gallery-lightbox-caption">{activeImage.caption}</p>
          </div>
        </dialog>
      )}
    </section>
  );
}
