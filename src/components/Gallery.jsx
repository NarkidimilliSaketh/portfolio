import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react"; // Import the close icon
import galleryData from "../data/gallery.json";
import { backgrounds } from "../styles/backgrounds";

const Gallery = () => {
  // --- STATE TO MANAGE THE SELECTED IMAGE ---
  // `selectedImage` will store the URL of the image to show in the modal.
  // It's `null` when the modal is closed.
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (imageSrc) => setSelectedImage(imageSrc);
  const closeModal = () => setSelectedImage(null);

  return (
    <>
      <section id="gallery" className={`py-20 px-4 text-white ${backgrounds.accent}`}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-3">Gallery</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
                // --- ADD ONCLICK HANDLER ---
                onClick={() => openModal(`/images/gallery/${item.image}`)}
              >
                <img
                  src={`/images/gallery/${item.image}`}
                  alt={item.title}
                  className="w-full h-72 object-cover transition-transform duration-500"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-sm text-purple-400 font-semibold">{item.category}</p>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- MODAL (LIGHTBOX) COMPONENT --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-center items-center bg-black/80"
            onClick={closeModal} // Close modal when clicking the background
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="relative bg-white p-4 rounded-lg shadow-xl"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            >
              <img
                src={selectedImage}
                alt="Enlarged view"
                className="max-w-[90vw] max-h-[85vh] object-contain"
              />
              <button
                onClick={closeModal}
                className="absolute -top-4 -right-4 bg-white text-black rounded-full p-2 hover:bg-gray-200 transition-colors"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;