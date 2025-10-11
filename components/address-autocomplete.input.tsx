import { LatLng } from "@/types";
import React, { useEffect, useRef, useState } from "react";
import { Input } from "./ui/input";

type AddressAutoCompleteInputProps = {
  onAddressSelect: (address: string, gpscoords: LatLng) => void;
  selectedAddress?: string;
  className?: string; // <-- Add this line
};

function AddressAutoCompleteInput({
  onAddressSelect,
  selectedAddress,
  className, // <-- Destructure here
}: AddressAutoCompleteInputProps) {
  const placesAutoCompleteRef = useRef<HTMLInputElement>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);

  const fetchSuggestions = async (query: string) => {
    try {
      const response = await fetch(
        `https://us1.locationiq.com/v1/autocomplete.php?key=${
          process.env.NEXT_PUBLIC_LOCATIONIQ_API_KEY
        }&q=${encodeURIComponent(query)}&format=json`
      );
      const data = await response.json();
      setSuggestions(data || []);
    } catch (error) {
      console.error("Error fetching LocationIQ suggestions:", error);
    }
  };

  const handlePlaceSelect = async (place: any) => {
    if (place && place.lat && place.lon) {
      onAddressSelect(place.display_name, {
        lat: parseFloat(place.lat),
        lng: parseFloat(place.lon),
      });
      setSuggestions([]); // Clear suggestions after selection
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    if (query.length > 2) {
      fetchSuggestions(query);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <div className="relative">
      <Input
        ref={placesAutoCompleteRef}
        defaultValue={selectedAddress}
        onChange={handleInputChange}
        className={className} // <-- Pass className here
      />
      {suggestions.length > 0 && (
        <ul className="absolute bg-white border shadow mt-1 w-full z-10">
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              onClick={() => handlePlaceSelect(suggestion)}
              className="cursor-pointer p-2 hover:bg-gray-200"
            >
              {suggestion.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AddressAutoCompleteInput;
