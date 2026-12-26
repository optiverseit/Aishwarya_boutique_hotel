import React from 'react';
import {
  Armchair,
  BedDouble,
  Briefcase,
  Building2,
  Coffee,
  Droplets,
  Moon,
  Snowflake,
  Sparkles,
  Tv,
  VolumeX,
  Wifi,
} from 'lucide-react';

function getAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes('wi-fi') || lower.includes('wifi')) return Wifi;
  if (lower.includes('air conditioning')) return Snowflake;
  if (lower.includes('rain shower') || lower.includes('shower')) return Droplets;
  if (lower.includes('tv')) return Tv;
  if (lower.includes('desk')) return Briefcase;
  if (lower.includes('drapes') || lower.includes('blackout')) return Moon;
  if (lower.includes('bed')) return BedDouble;
  if (lower.includes('elevator')) return Building2;
  if (lower.includes('parlor') || lower.includes('lounge')) return Armchair;
  if (lower.includes('espresso') || lower.includes('coffee')) return Coffee;
  if (lower.includes('acoustic') || lower.includes('glazing')) return VolumeX;
  return Sparkles;
}

interface AmenityListProps {
  amenities: string[];
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export const RoomAmenitiesList: React.FC<AmenityListProps> = ({
  amenities,
  showLabel = true,
  size = 'sm',
}) => {
  const isMd = size === 'md';
  return (
    <div>
      {showLabel && (
        <div className="text-[10px] uppercase tracking-[0.16em] text-[#9C7228] font-bold mb-2">
          Amenities
        </div>
      )}
      <div className={`flex flex-wrap ${isMd ? 'gap-3' : 'gap-2'}`}>
        {amenities.map((amenity) => {
          const Icon = getAmenityIcon(amenity);
          return (
            <span
              key={amenity}
              className={`inline-flex items-center rounded-full bg-white/85 border border-[#C89B45]/30 font-medium text-[#2B1317] ${
                isMd
                  ? 'gap-2.5 px-5 py-2.5 text-sm sm:text-base'
                  : 'gap-1.5 px-2.5 py-1 text-[11px]'
              }`}
            >
              <Icon
                className={`text-[#5E1622] shrink-0 ${isMd ? 'w-5 h-5' : 'w-3 h-3'}`}
              />
              <span>{amenity}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
