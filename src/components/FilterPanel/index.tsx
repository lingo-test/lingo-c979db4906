import React, { useState } from 'react';
import { X, Plus, Minus, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: any;
  onFiltersChange: (filters: any) => void;
}

const FilterPanel = ({ isOpen, onClose, filters, onFiltersChange }: FilterPanelProps) => {
  const [tempFilters, setTempFilters] = useState(filters);
  const [showPropertyTypes, setShowPropertyTypes] = useState(false);
  const [showAmenities, setShowAmenities] = useState(false);

  const handleApplyFilters = () => {
    onFiltersChange(tempFilters);
    onClose();
  };

  const handleResetFilters = () => {
    setTempFilters({
      location: '',
      checkIn: null,
      checkOut: null,
      guests: 1,
      minPrice: 0,
      maxPrice: 1000,
      propertyTypes: [],
      amenities: []
    });
  };

  const updateGuests = (value: number) => {
    if (value >= 1) {
      setTempFilters({ ...tempFilters, guests: value });
    }
  };

  const togglePropertyType = (type: string) => {
    const newTypes = tempFilters.propertyTypes.includes(type)
      ? tempFilters.propertyTypes.filter((t: string) => t !== type)
      : [...tempFilters.propertyTypes, type];
    
    setTempFilters({ ...tempFilters, propertyTypes: newTypes });
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = tempFilters.amenities.includes(amenity)
      ? tempFilters.amenities.filter((a: string) => a !== amenity)
      : [...tempFilters.amenities, amenity];
    
    setTempFilters({ ...tempFilters, amenities: newAmenities });
  };

  const propertyTypes = [
    "整套房源", "独立房间", "合住房间", "酒店房间", "公寓", "别墅", "木屋", "度假屋"
  ];

  const amenitiesList = [
    "无线网络", "厨房", "免费停车", "游泳池", "健身房", "洗衣机", "空调", "暖气"
  ];

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose}></div>
      )}
      
      <div className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <button onClick={handleResetFilters} className="text-sm font-medium text-gray-600">
              清除筛选条件
            </button>
            <button onClick={onClose}>
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Location */}
            <div>
              <h3 className="font-semibold mb-2">地点</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索目的地"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-airbnb-red focus:border-transparent"
                  value={tempFilters.location}
                  onChange={(e) => setTempFilters({ ...tempFilters, location: e.target.value })}
                />
                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Dates */}
            <div>
              <h3 className="font-semibold mb-2">入住和退房日期</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="border border-gray-300 rounded-lg p-3">
                  <div className="text-xs text-gray-500">入住</div>
                  <div className="font-medium">
                    {tempFilters.checkIn ? format(tempFilters.checkIn, 'MMM d', { locale: zhCN }) : '添加日期'}
                  </div>
                </div>
                <div className="border border-gray-300 rounded-lg p-3">
                  <div className="text-xs text-gray-500">退房</div>
                  <div className="font-medium">
                    {tempFilters.checkOut ? format(tempFilters.checkOut, 'MMM d', { locale: zhCN }) : '添加日期'}
                  </div>
                </div>
              </div>
            </div>

            {/* Guests */}
            <div>
              <h3 className="font-semibold mb-2">客人</h3>
              <div className="flex items-center justify-between border border-gray-300 rounded-lg p-3">
                <span>客人</span>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => updateGuests(tempFilters.guests - 1)}
                    disabled={tempFilters.guests <= 1}
                    className="p-1 rounded-full border border-gray-300 disabled:opacity-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center">{tempFilters.guests}</span>
                  <button 
                    onClick={() => updateGuests(tempFilters.guests + 1)}
                    className="p-1 rounded-full border border-gray-300"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-semibold mb-2">价格范围 (每晚)</h3>
              <div className="px-1">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="10"
                  value={tempFilters.maxPrice}
                  onChange={(e) => setTempFilters({ ...tempFilters, maxPrice: parseInt(e.target.value) })}
                  className="price-slider w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>¥{tempFilters.minPrice}</span>
                  <span>¥{tempFilters.maxPrice}</span>
                </div>
              </div>
            </div>

            {/* Property Types */}
            <div>
              <div 
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setShowPropertyTypes(!showPropertyTypes)}
              >
                <h3 className="font-semibold">房源类型</h3>
                <button>
                  {showPropertyTypes ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </button>
              </div>
              
              {showPropertyTypes && (
                <div className="mt-3 space-y-2">
                  {propertyTypes.map((type) => (
                    <div key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        id={type}
                        checked={tempFilters.propertyTypes.includes(type)}
                        onChange={() => togglePropertyType(type)}
                        className="h-4 w-4 text-airbnb-red border-gray-300 rounded focus:ring-airbnb-red"
                      />
                      <label htmlFor={type} className="ml-2 text-gray-700">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Amenities */}
            <div>
              <div 
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setShowAmenities(!showAmenities)}
              >
                <h3 className="font-semibold">便利设施</h3>
                <button>
                  {showAmenities ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </button>
              </div>
              
              {showAmenities && (
                <div className="mt-3 space-y-2">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center">
                      <input
                        type="checkbox"
                        id={amenity}
                        checked={tempFilters.amenities.includes(amenity)}
                        onChange={() => toggleAmenity(amenity)}
                        className="h-4 w-4 text-airbnb-red border-gray-300 rounded focus:ring-airbnb-red"
                      />
                      <label htmlFor={amenity} className="ml-2 text-gray-700">
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t">
            <button
              onClick={handleApplyFilters}
              className="w-full bg-airbnb-red text-white font-medium py-3 rounded-lg hover:bg-red-600 transition-colors"
            >
              显示房源
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;