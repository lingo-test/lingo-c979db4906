import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';

interface PropertyCardProps {
  property: any;
  onFavoriteToggle: (id: number) => void;
}

const PropertyCard = ({ property, onFavoriteToggle }: PropertyCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === property.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? property.images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="property-card group">
      {/* Image Carousel */}
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={property.images[currentImageIndex]} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            
            {/* Indicators */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {property.images.map((_: string, index: number) => (
                <div 
                  key={index}
                  className={`h-1.5 w-1.5 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'}`}
                ></div>
              ))}
            </div>
          </>
        )}
        
        {/* Favorite Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(property.id);
          }}
          className="absolute top-2 right-2 p-2 rounded-full hover:bg-gray-100"
        >
          <Heart 
            className={`h-5 w-5 ${property.isFavorite ? 'fill-red-500 text-red-500' : 'text-white stroke-2'}`} 
          />
        </button>
      </div>
      
      {/* Property Info */}
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-gray-900 truncate">{property.title}</h3>
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-current text-airbnb-red" />
            <span className="ml-1 text-sm">{property.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mt-1">{property.location}</p>
        <p className="text-gray-500 text-sm">{property.dates}</p>
        
        <div className="mt-2">
          <span className="font-semibold">¥{property.price}</span>
          <span className="text-gray-500"> 晚</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;