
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

export const initialHotels: HotelData[] = [
    { 
        id: 'HTL-001', 
        hotelName: 'Grand Hyatt', 
        city: 'New York', 
        starRating: 5, 
        status: 'approved', 
        requestDate: '2024-07-20', 
        country: 'USA', 
        state: 'New York', 
        addressLine: '109 E 42nd St', 
        pinCode: '10017', 
        contactName: 'Jane Doe', 
        contactPhone: '123-456-7890', 
        contactEmail: 'grand@hyatt.com',
        checkInTime: '15:00',
        checkOutTime: '12:00',
        propertyAmenities: ['wifi', 'pool', 'gym', 'restaurant'],
        roomTypes: [
            { roomName: 'King Bed', occupancy: 2, bedType: 'king', basePricePerNight: 350, availableRooms: 10, amenities: ['ac', 'tv'], refundable: 'yes' }
        ]
    },
    { 
        id: 'HTL-002', 
        hotelName: 'Sunset Lodge', 
        city: 'California', 
        starRating: 4, 
        status: 'approved', 
        requestDate: '2024-07-15', 
        country: 'USA', 
        state: 'California', 
        addressLine: '123 Sunset Blvd', 
        pinCode: '90210', 
        contactName: 'John Smith', 
        contactPhone: '123-456-7891', 
        contactEmail: 'sunset@lodge.com',
        checkInTime: '14:00',
        checkOutTime: '11:00',
        propertyAmenities: ['wifi', 'parking'],
        roomTypes: [
            { roomName: 'Double Queen', occupancy: 4, bedType: 'queen', basePricePerNight: 250, availableRooms: 15, amenities: ['ac', 'tv', 'wifi'], refundable: 'yes' }
        ]
    },
    { 
        id: 'HTL-003', 
        hotelName: 'The Cozy Inn', 
        city: 'Texas', 
        starRating: 3, 
        status: 'denied', 
        requestDate: '2024-07-10', 
        country: 'USA', 
        state: 'Texas', 
        addressLine: '456 Lone Star Rd', 
        pinCode: '75001', 
        contactName: 'Jim Beam', 
        contactPhone: '123-456-7892', 
        contactEmail: 'cozy@inn.com',
        checkInTime: '12:00',
        checkOutTime: '10:00',
        propertyAmenities: ['wifi'],
        roomTypes: [
            { roomName: 'Standard', occupancy: 2, bedType: 'double', basePricePerNight: 100, availableRooms: 5, amenities: ['tv'], refundable: 'no' }
        ]
    },
    { 
        id: 'HTL-004', 
        hotelName: 'Ocean Breeze', 
        city: 'Miami', 
        starRating: 5, 
        status: 'pending', 
        requestDate: '2024-07-28', 
        country: 'USA', 
        state: 'Florida', 
        addressLine: '789 Ocean Drive', 
        pinCode: '33101', 
        contactName: 'Sara Connor', 
        contactPhone: '123-456-7893', 
        contactEmail: 'ocean@breeze.com', 
        description: 'A luxurious beachfront property with stunning ocean views.',
        checkInTime: '16:00',
        checkOutTime: '11:00',
        propertyAmenities: ['wifi', 'pool', 'spa', 'restaurant'],
        cancellationPolicy: 'Free cancellation up to 48 hours before check-in.',
        houseRules: 'No smoking. No parties.',
        roomTypes: [
            { roomName: 'Ocean View Suite', occupancy: 2, bedType: 'king', basePricePerNight: 500, availableRooms: 5, amenities: ['ac', 'tv', 'wifi', 'minibar', 'balcony'], refundable: 'yes' },
            { roomName: 'Partial Ocean View', occupancy: 2, bedType: 'queen', basePricePerNight: 400, availableRooms: 10, amenities: ['ac', 'tv', 'wifi'], refundable: 'no' }
        ] 
    },
];
