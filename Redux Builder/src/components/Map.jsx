import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useSelector } from 'react-redux';
import { MapPin } from 'lucide-react';

// Fix for Leaflet default icon issues in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Map = () => {
  const { items } = useSelector((state) => state.restaurants);
  const position = [12.9716, 77.5946]; // Bangalore center

  return (
    <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative">
      <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {items.map((res) => (
          <Marker key={res.id} position={[res.lat, res.lng]}>
            <Popup>
              <div className="p-1">
                <p className="font-bold">{res.name}</p>
                <p className="text-xs text-gray-500">{res.cuisine}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="absolute bottom-4 left-4 z-[500] bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-md border text-xs font-bold text-gray-700 flex items-center gap-2">
        <MapPin size={14} className="text-primary" />
        <span>Live in Gandhinagar</span>
      </div>
    </div>
  );
};

export default Map;
