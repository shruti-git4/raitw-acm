import PageHeader from "../components/PageHeader";
import GalleryGrid from "../components/GalleryGrid";
import { galleryImages } from "../data/gallery";

export default function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Moments"
        title="Gallery"
        description="A look back at our workshops, hackathons, and community events. Click any photo to view it in full."
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="container-page">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </>
  );
}
