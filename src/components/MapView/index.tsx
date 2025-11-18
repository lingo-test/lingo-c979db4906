import React from 'react';

interface MapViewProps {
  properties: any[];
}

const MapView = ({ properties }: MapViewProps) => {
  return (
    <div className="h-full w-full bg-gray-100 relative">
      {/* Map Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700">地图视图</h3>
          <p className="text-gray-500 mt-2">这里会显示房源在地图上的位置</p>
        </div>
      </div>
      
      {/* Property Markers */}
      {properties.map((property) => (
        <div 
          key={property.id}
          className="absolute bg-white rounded-lg shadow-lg border border-gray-200 p-2 cursor-pointer hover:shadow-xl transition-shadow"
          style={{
            left: `${20 + (property.id * 10)}%`,
            top: `${30 + (property.id * 5)}%`
          }}
        >
          <div className="flex items-center">
            <img 
              src={property.images[0]} 
              alt={property.title}
              className="w-12 h-12 object-cover rounded"
            />
            <div className="ml-2">
              <div className="font-semibold text-sm">¥{property.price}</div>
              <div className="text-xs text-gray-500">晚</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MapView;