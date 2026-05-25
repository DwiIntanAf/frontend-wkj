import React, { useState } from 'react';

interface ImageUploadProps {
  maxImages?: number;
  existingImages?: string[];
  onImagesChange: (imageData: { 
    files: File[]; 
    previews: string[]; 
  }) => void;
}

const MultiImageUpload: React.FC<ImageUploadProps> = ({ 
  maxImages = 5, 
  existingImages = [], 
  onImagesChange 
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>(existingImages);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    
    // Limit total images to maxImages
    const totalImages = previewImages.length + files.length;
    const filesToAdd = files.slice(0, maxImages - previewImages.length);

    // Create preview URLs for new files
    const newPreviewUrls = filesToAdd.map(file => URL.createObjectURL(file));

    // Update state
    setSelectedFiles(prev => [...prev, ...filesToAdd]);
    setPreviewImages(prev => [...prev, ...newPreviewUrls]);

    // Notify parent component
    onImagesChange({
      files: [...selectedFiles, ...filesToAdd],
      previews: [...previewImages, ...newPreviewUrls]
    });
  };

  const removeImage = (indexToRemove: number) => {
    const newSelectedFiles = selectedFiles.filter((_, index) => index !== indexToRemove);
    const newPreviewImages = previewImages.filter((_, index) => index !== indexToRemove);

    setSelectedFiles(newSelectedFiles);
    setPreviewImages(newPreviewImages);

    // Notify parent component
    onImagesChange({
      files: newSelectedFiles,
      previews: newPreviewImages
    });
  };

  return (
    <div>
      <label className="block text-gray-700 mb-2">Gambar Produk (Max {maxImages} gambar)</label>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="border rounded-lg w-full p-2 mb-4"
        disabled={previewImages.length >= maxImages}
      />
      
      <div className="flex flex-wrap gap-2">
        {previewImages.map((image, index) => (
          <div key={index} className="relative">
            <img
              src={image.startsWith('blob:') ? image : `${process.env.REACT_APP_API_URL}${image}`}
              alt={`Product preview ${index + 1}`}
              className="h-20 w-20 object-cover rounded"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiImageUpload;