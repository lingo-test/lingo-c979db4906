import React, { useState } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import PropertyCard from './components/PropertyCard';
import MapView from './components/MapView';
import { Filter, Map, List, SlidersHorizontal } from 'lucide-react';
import { mockProperties } from './mock-data';

function App() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [properties] = useState(mockProperties);
  const [filters, setFilters] = useState({
    location: '',
    checkIn: null,
    checkOut: null,
    guests: 1,
    minPrice: 0,
    maxPrice: 1000,
    propertyTypes: [],
    amenities: []
  });

  const toggleFavorite = (id: number) => {
    // In a real app, this would update the property in state
    console.log(`Toggled favorite for property ${id}`);
  };

  const filteredProperties = properties.filter(property => 
    property.price >= filters.minPrice && 
    property.price <= filters.maxPrice &&
    (filters.location === '' || property.location.includes(filters.location))
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Filters Bar */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 py-4 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              <button className="filter-btn whitespace-nowrap">
                <Filter className="h-4 w-4 mr-2" />
                筛选条件
              </button>
              <button 
                className="filter-btn whitespace-nowrap"
                onClick={() => setIsFilterPanelOpen(true)}
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                更多筛选条件
              </button>
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
              >
                <List className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`p-2 rounded-lg ${viewMode === 'map' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
              >
                <Map className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-6">
        {viewMode === 'list' ? (
          <div>
            <div className="mb-4">
              <h1 className="text-2xl font-semibold">精选房源</h1>
              <p className="text-gray-600">{filteredProperties.length}个房源</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  onFavoriteToggle={toggleFavorite} 
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="h-[calc(100vh-180px)]">
            <MapView properties={filteredProperties} />
          </div>
        )}
      </div>
      
      <FilterPanel 
        isOpen={isFilterPanelOpen}
        onClose={() => setIsFilterPanelOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </div>
  );
}

export default App;