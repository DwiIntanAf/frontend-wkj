import React from "react";
import Navbar from "../component/includes/navbar";
import Footer from "../component/includes/footer";
import HeroBanner from "../component/includes/banner";
import ServiceGrid from "../component/includes/card/Layanan";
import ProductPage from "../component/includes/product";
import Detection from "../component/includes/detaction";
import NewsGrid from "../component/includes/card/berita";
import Gallery from "../component/includes/gallery";
import Galleryvideo from "../component/includes/video";

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <HeroBanner />

        {/* Main Content Container */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Produk Wisata Kesehatan Jamu Section */}
          <section className="py-8 sm:py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Produk Wisata Kesehatan Jamu
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600">
                Temukan produk herbal terbaik untuk kesehatan Anda
              </p>
            </div>
            <div className="relative">
              <ProductPage showSearchAndFilter={true} limit={6} />
            </div>
          </section>

          {/* Identifikasi Tanaman Section */}
          <section className="py-8 sm:py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Identifikasi Tanaman
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mt-2">
                Deteksi dan kenali tanaman herbal Anda
              </p>
            </div>
            <Detection />
          </section>

          {/* Gallery Section */}
          <section className="py-8 sm:py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Galeri Wisata Kesehatan
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600">
                Jelajahi koleksi foto dari destinasi wisata kesehatan kami
              </p>
            </div>
            <Gallery />
          </section>

          {/* Video Gallery Section */}
          <section className="py-8 sm:py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Video Galeri Wisata Kesehatan
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600">
                Tonton video menarik tentang wisata kesehatan kami
              </p>
            </div>
            <Galleryvideo />
          </section>

          {/* Layanan Wisata Kesehatan Jamu Section */}
          <section className="py-8 sm:py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Layanan Wisata Kesehatan Jamu
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mt-2">
                Temukan pelayanan untuk kesehatan Anda
              </p>
            </div>
            <ServiceGrid />
          </section>

          {/* Berita Terkait Section */}
          <section className="py-8 sm:py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Berita Terkait
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mt-2">
                Informasi terbaru seputar kesehatan
              </p>
            </div>
            <NewsGrid isHomePage={true} />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;