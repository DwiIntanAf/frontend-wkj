import React, { useState, useRef } from 'react';
import Cropper from 'react-cropper';
import 'cropperjs/dist/cropper.css';

interface MultiUploadCropperProps {
  onFilesCropped: (files: File[]) => void;
  existingImages?: string[];
  maxImages?: number;
}

const MultiUploadCropper: React.FC<MultiUploadCropperProps> = ({ 
  onFilesCropped, 
  existingImages = [],
  maxImages = 5
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [croppedFiles, setCroppedFiles] = useState<File[]>([]);
  const [currentCropperIndex, setCurrentCropperIndex] = useState<number | null>(null);
  const cropperRef = useRef<HTMLImageElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      const totalFiles = files.length + newFiles.length;
      
      if (totalFiles > maxImages) {
        alert(`Maximum of ${maxImages} images allowed`);
        return;
      }

      setFiles([...files, ...newFiles]);
      setCurrentCropperIndex(files.length);
    }
  };

  const handleCrop = () => {
    if (currentCropperIndex !== null && cropperRef.current) {
      const cropper = (cropperRef.current as any).cropper;
      const croppedCanvas = cropper.getCroppedCanvas();
      
      croppedCanvas.toBlob((blob: Blob) => {
        const croppedFile = new File([blob], files[currentCropperIndex].name, {
          type: files[currentCropperIndex].type
        });

        const newCroppedFiles = [...croppedFiles];
        newCroppedFiles[currentCropperIndex] = croppedFile;
        
        setCroppedFiles(newCroppedFiles);
        
        // Move to next file or finish
        if (currentCropperIndex < files.length - 1) {
          setCurrentCropperIndex(currentCropperIndex + 1);
        } else {
          onFilesCropped(newCroppedFiles);
          setCurrentCropperIndex(null);
        }
      }, files[currentCropperIndex].type);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    const newCroppedFiles = croppedFiles.filter((_, i) => i !== index);
    
    setFiles(newFiles);
    setCroppedFiles(newCroppedFiles);
  };

  return (
    <div>
      {files.length < maxImages && (
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="border rounded-lg w-full p-2"
        />
      )}

      {currentCropperIndex !== null && (
        <div>
          <Cropper
            ref={cropperRef}
            src={URL.createObjectURL(files[currentCropperIndex])}
            style={{ height: 400, width: '100%' }}
            initialAspectRatio={1}
            guides={true}
          />
          <div className="flex justify-end mt-4">
            <button 
              onClick={handleCrop} 
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              {currentCropperIndex < files.length - 1 
                ? 'Crop and Next' 
                : 'Crop and Finish'}
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 grid grid-cols-4 gap-2">
        {existingImages.map((img, index) => (
          <div key={`existing-${index}`} className="relative">
            <img 
              src={`${process.env.REACT_APP_API_URL}${img}`} 
              alt={`Existing product ${index}`} 
              className="h-20 w-20 object-cover rounded"
            />
          </div>
        ))}
        {croppedFiles.map((file, index) => (
          <div key={index} className="relative">
            <img 
              src={URL.createObjectURL(file)} 
              alt={`Cropped ${file.name}`} 
              className="h-20 w-20 object-cover rounded"
            />
            <button 
              onClick={() => removeFile(index)}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 text-xs"
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiUploadCropper;