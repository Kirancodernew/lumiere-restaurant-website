import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { 
  MapPin, 
  Navigation, 
  Phone, 
  Clock, 
  Star, 
  Car, 
  Train, 
  Coffee,
  ShoppingBag,
  TreePine,
  Building,
  ExternalLink,
  Layers,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapLocation {
  id: string;
  name: string;
  type: 'restaurant' | 'landmark' | 'transport' | 'parking' | 'attraction';
  position: [number, number];
  icon: React.ComponentType<any>;
  color: string;
  description?: string;
  distance?: string;
  walkTime?: string;
  phone?: string;
  website?: string;
}

// Custom map control component
const MapControls: React.FC<{
  onStyleChange: (style: string) => void;
  currentStyle: string;
}> = ({ onStyleChange, currentStyle }) => {
  const map = useMap();

  const handleZoomIn = () => {
    map.zoomIn();
  };

  const handleZoomOut = () => {
    map.zoomOut();
  };

  return (
    <div className="leaflet-top leaflet-right">
      <div className="leaflet-control leaflet-bar">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleZoomIn}
            className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gold-600 transition-all duration-200 border-b border-gray-200"
            title="Zoom In"
          >
            <ZoomIn size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleZoomOut}
            className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gold-600 transition-all duration-200 border-b border-gray-200"
            title="Zoom Out"
          >
            <ZoomOut size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onStyleChange(currentStyle === 'street' ? 'satellite' : 'street')}
            className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gold-600 transition-all duration-200"
            title="Change Map Style"
          >
            <Layers size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export const RealMap: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [mapStyle, setMapStyle] = useState<'street' | 'satellite'>('street');
  const [isLoaded, setIsLoaded] = useState(false);

  // Lumière Restaurant location (Manhattan, NYC)
  const restaurantPosition: [number, number] = [40.7359, -73.9911]; // Union Square area

  const mapLocations: MapLocation[] = [
    {
      id: 'lumiere',
      name: 'Lumière Restaurant',
      type: 'restaurant',
      position: restaurantPosition,
      icon: MapPin,
      color: 'text-gold-500',
      description: 'Fine dining excellence in the heart of Manhattan',
      phone: '+1 (555) 123-4567',
      website: 'https://lumiere.com'
    },
    {
      id: 'union-square',
      name: 'Union Square Park',
      type: 'landmark',
      position: [40.7359, -73.9906],
      icon: TreePine,
      color: 'text-green-500',
      distance: '2 blocks',
      walkTime: '3 min walk',
      description: 'Historic park and farmers market'
    },
    {
      id: 'subway-union',
      name: 'Union Square Station',
      type: 'transport',
      position: [40.7357, -73.9910],
      icon: Train,
      color: 'text-blue-500',
      distance: '1 block',
      walkTime: '2 min walk',
      description: 'Major subway hub - Lines 4,5,6,L,N,Q,R,W'
    },
    {
      id: 'valet-parking',
      name: 'Valet Parking',
      type: 'parking',
      position: [40.7361, -73.9908],
      icon: Car,
      color: 'text-purple-500',
      description: 'Complimentary valet service for dinner guests',
      distance: '50 meters',
      walkTime: '1 min walk'
    },
    {
      id: 'madison-square',
      name: 'Madison Square Garden',
      type: 'attraction',
      position: [40.7505, -73.9934],
      icon: Building,
      color: 'text-orange-500',
      distance: '0.8 miles',
      walkTime: '15 min walk',
      description: 'World-famous arena and entertainment venue'
    },
    {
      id: 'coffee-roasters',
      name: 'Blue Bottle Coffee',
      type: 'attraction',
      position: [40.7365, -73.9903],
      icon: Coffee,
      color: 'text-amber-600',
      distance: '1 block',
      walkTime: '2 min walk',
      description: 'Artisan coffee roasters'
    },
    {
      id: 'union-market',
      name: 'Union Square Market',
      type: 'attraction',
      position: [40.7366, -73.9899],
      icon: ShoppingBag,
      color: 'text-pink-500',
      distance: '3 blocks',
      walkTime: '5 min walk',
      description: 'Farmers market and local vendors'
    }
  ];

  // Create custom icons for different location types
  const createCustomIcon = (location: MapLocation) => {
    const iconColor = location.type === 'restaurant' ? '#D4AF37' : '#6B7280';
    const iconSize = location.type === 'restaurant' ? 40 : 30;
    
    return L.divIcon({
      html: `
        <div style="
          width: ${iconSize}px;
          height: ${iconSize}px;
          background: ${location.type === 'restaurant' ? 'linear-gradient(135deg, #D4AF37, #B8860B)' : '#ffffff'};
          border: 3px solid ${location.type === 'restaurant' ? '#B8860B' : iconColor};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          ${location.type === 'restaurant' ? 'animation: pulse 2s infinite;' : ''}
        ">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${location.type === 'restaurant' ? '#ffffff' : iconColor}" stroke-width="2">
            ${location.type === 'restaurant' ? '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="m16 10-4 4-4-4"/>' : 
              location.type === 'transport' ? '<path d="M3 6h18l-2 9H5L3 6z"/><path d="M8 21l1-9"/><path d="M16 21l-1-9"/>' :
              location.type === 'parking' ? '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/>' :
              '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>'}
          </svg>
        </div>
        <style>
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
        </style>
      `,
      className: 'custom-marker',
      iconSize: [iconSize, iconSize],
      iconAnchor: [iconSize / 2, iconSize / 2],
    });
  };

  const getTileLayerUrl = () => {
    switch (mapStyle) {
      case 'satellite':
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      default:
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }
  };

  const getTileLayerAttribution = () => {
    switch (mapStyle) {
      case 'satellite':
        return '&copy; <a href="https://www.esri.com/">Esri</a>';
      default:
        return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    }
  };

  const handleGetDirections = (location?: MapLocation) => {
    const target = location || mapLocations.find(l => l.id === 'lumiere');
    if (target) {
      const [lat, lng] = target.position;
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
    }
  };

  const selectedLocationData = mapLocations.find(l => l.id === selectedLocation);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* Map Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-2 border-gold-200/30 dark:border-gold-800/30"
      >
        {isLoaded && (
          <MapContainer
            center={restaurantPosition}
            zoom={16}
            style={{ height: '100%', width: '100%' }}
            className="rounded-3xl"
            zoomControl={false}
          >
            <TileLayer
              url={getTileLayerUrl()}
              attribution={getTileLayerAttribution()}
            />
            
            {/* Restaurant Circle Area */}
            <Circle
              center={restaurantPosition}
              radius={200}
              pathOptions={{
                color: '#D4AF37',
                fillColor: '#D4AF37',
                fillOpacity: 0.1,
                weight: 2,
                dashArray: '5, 5'
              }}
            />

            {/* Location Markers */}
            {mapLocations.map((location) => (
              <Marker
                key={location.id}
                position={location.position}
                icon={createCustomIcon(location)}
                eventHandlers={{
                  click: () => setSelectedLocation(location.id)
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-4 min-w-[250px]">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        location.type === 'restaurant' 
                          ? 'bg-gradient-to-br from-gold-400 to-gold-600' 
                          : 'bg-gray-100'
                      }`}>
                        <location.icon 
                          size={18} 
                          className={location.type === 'restaurant' ? 'text-white' : location.color} 
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">
                          {location.name}
                        </h3>
                        {location.distance && (
                          <p className="text-sm text-gold-600 font-medium">
                            {location.distance} • {location.walkTime}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    {location.description && (
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {location.description}
                      </p>
                    )}

                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleGetDirections(location)}
                        className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <Navigation size={14} />
                        <span>Directions</span>
                      </button>
                      
                      {location.phone && (
                        <button
                          onClick={() => window.open(`tel:${location.phone}`)}
                          className="px-4 py-2 border border-gold-500 text-gold-600 hover:bg-gold-50 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2"
                        >
                          <Phone size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

            <MapControls onStyleChange={setMapStyle} currentStyle={mapStyle} />
          </MapContainer>
        )}

        {/* Loading Overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-gold-200 border-t-gold-500 rounded-full"
            />
          </div>
        )}

        {/* Map Style Indicator */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-gray-200/50">
          <span className="text-sm font-medium text-gray-700 capitalize flex items-center space-x-2">
            <Layers size={14} className="text-gold-500" />
            <span>{mapStyle === 'street' ? 'Street View' : 'Satellite View'}</span>
          </span>
        </div>

        {/* Restaurant Highlight Badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-4 left-4 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2"
        >
          <Star size={16} />
          <span className="font-semibold">Lumière Restaurant</span>
        </motion.div>
      </motion.div>

      {/* Selected Location Details */}
      <AnimatePresence>
        {selectedLocationData && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${
                    selectedLocationData.type === 'restaurant' 
                      ? 'bg-gradient-to-br from-gold-400 to-gold-600' 
                      : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600'
                  }`}>
                    <selectedLocationData.icon 
                      size={24} 
                      className={selectedLocationData.type === 'restaurant' ? 'text-white' : selectedLocationData.color} 
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedLocationData.name}
                    </h3>
                    {selectedLocationData.description && (
                      <p className="text-gray-600 dark:text-gray-400 text-lg">
                        {selectedLocationData.description}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <motion.div
                    whileHover={{ rotate: 90 }}
                    className="w-6 h-6 text-gray-500 flex items-center justify-center"
                  >
                    ×
                  </motion.div>
                </button>
              </div>

              {/* Location Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {selectedLocationData.distance && (
                  <div className="flex items-center space-x-3 p-4 bg-gold-50 dark:bg-gold-900/20 rounded-xl">
                    <Navigation size={20} className="text-gold-500" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Distance</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{selectedLocationData.distance}</p>
                    </div>
                  </div>
                )}
                
                {selectedLocationData.walkTime && (
                  <div className="flex items-center space-x-3 p-4 bg-gold-50 dark:bg-gold-900/20 rounded-xl">
                    <Clock size={20} className="text-gold-500" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Walking Time</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{selectedLocationData.walkTime}</p>
                    </div>
                  </div>
                )}

                {selectedLocationData.type === 'restaurant' && (
                  <div className="flex items-center space-x-3 p-4 bg-gold-50 dark:bg-gold-900/20 rounded-xl">
                    <Star size={20} className="text-gold-500" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Rating</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">4.9/5 ★★★★★</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleGetDirections(selectedLocationData)}
                  className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                >
                  <Navigation size={20} />
                  <span>Get Directions</span>
                  <ExternalLink size={16} />
                </motion.button>
                
                {selectedLocationData.phone && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => window.open(`tel:${selectedLocationData.phone}`)}
                    className="px-8 py-4 border-2 border-gold-500 text-gold-600 dark:text-gold-400 hover:bg-gold-50 dark:hover:bg-gold-900/20 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-3"
                  >
                    <Phone size={20} />
                    <span>Call Now</span>
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleGetDirections()}
          className="flex items-center justify-center space-x-3 p-6 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Navigation size={24} />
          <span>Get Directions</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.open('tel:+15551234567')}
          className="flex items-center justify-center space-x-3 p-6 bg-white dark:bg-gray-800 border-2 border-gold-300 dark:border-gold-700 text-gold-600 dark:text-gold-400 hover:bg-gold-50 dark:hover:bg-gold-900/20 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Phone size={24} />
          <span>Call Restaurant</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setMapStyle(mapStyle === 'street' ? 'satellite' : 'street')}
          className="flex items-center justify-center space-x-3 p-6 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Layers size={24} />
          <span>Switch View</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.open('https://www.uber.com/us/en/ride/', '_blank')}
          className="flex items-center justify-center space-x-3 p-6 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Car size={24} />
          <span>Book Ride</span>
        </motion.button>
      </div>

      {/* Nearby Locations Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20 rounded-3xl p-8 border border-gold-200/50 dark:border-gold-800/30"
      >
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Explore the <span className="text-gold-600">Neighborhood</span>
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mapLocations
            .filter(location => location.type !== 'restaurant')
            .map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => setSelectedLocation(location.id)}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700 hover:border-gold-300 dark:hover:border-gold-700"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center">
                    <location.icon size={20} className={location.color} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {location.name}
                    </h4>
                    {location.distance && (
                      <p className="text-sm text-gold-600 dark:text-gold-400 font-medium">
                        {location.distance}
                      </p>
                    )}
                  </div>
                </div>
                
                {location.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {location.description}
                  </p>
                )}
                
                {location.walkTime && (
                  <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                    <Clock size={14} />
                    <span className="text-sm">{location.walkTime}</span>
                  </div>
                )}
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* Transportation Hub */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {[
          {
            icon: Car,
            title: 'By Car',
            description: 'Complimentary valet parking available',
            details: '15 minutes from Times Square',
            action: () => handleGetDirections(),
            gradient: 'from-purple-500 to-purple-600'
          },
          {
            icon: Train,
            title: 'By Subway',
            description: '2 blocks from Union Square Station',
            details: 'Lines 4, 5, 6, L, N, Q, R, W',
            action: () => setSelectedLocation('subway-union'),
            gradient: 'from-blue-500 to-blue-600'
          },
          {
            icon: Phone,
            title: 'Need Help?',
            description: 'Call us for directions or assistance',
            details: 'Available 24/7 for reservations',
            action: () => window.open('tel:+15551234567'),
            gradient: 'from-green-500 to-green-600'
          }
        ].map((option, index) => (
          <motion.div
            key={option.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            onClick={option.action}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700 hover:border-gold-300 dark:hover:border-gold-700"
          >
            <div className={`w-16 h-16 bg-gradient-to-br ${option.gradient} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
              <option.icon size={28} className="text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 text-center">
              {option.title}
            </h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium text-center">
              {option.description}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
              {option.details}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};