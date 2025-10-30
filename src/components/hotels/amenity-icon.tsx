
import { Wifi, ParkingSquare, Sprout, Dumbbell, Utensils } from "lucide-react";

export const AmenityIcon = ({ amenity }: { amenity: string }) => {
    switch (amenity) {
        case 'wifi': return <Wifi className="w-3 h-3 mr-1.5" />;
        case 'parking': return <ParkingSquare className="w-3 h-3 mr-1.5" />;
        case 'pool': return <Sprout className="w-3 h-3 mr-1.5" />; // Using Sprout as a placeholder for pool/spa
        case 'spa': return <Sprout className="w-3 h-3 mr-1.5" />;
        case 'gym': return <Dumbbell className="w-3 h-3 mr-1.5" />;
        case 'restaurant': return <Utensils className="w-3 h-3 mr-1.5" />;
        default: return null;
    }
}
