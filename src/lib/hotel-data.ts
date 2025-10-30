
export type RoomType = {
    roomName: string;
    occupancy: number;
    bedType: string;
    basePricePerNight: number;
    availableRooms: number;
    amenities?: string[];
    refundable: string;
};

export type HotelData = {
    id: string;
    hotelName: string;
    city: string;
    starRating: number;
    status: 'pending' | 'approved' | 'denied';
    requestDate: string;
    description?: string;
    country: string;
    state: string;
    addressLine: string;
    pinCode: string;
    contactName: string;
    contactPhone: string;
    contactEmail: string;
    propertyAmenities?: string[];
    checkInTime: string;
    checkOutTime: string;
    cancellationPolicy?: string;
    houseRules?: string;
    roomTypes: RoomType[];
};

    