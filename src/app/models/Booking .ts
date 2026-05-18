import { RoomType } from './RoomType';

export interface Booking {
  id: number;
  guestName: string;
  email?: string;
  phone?: string;
  roomNumber: number;
  roomType: RoomType;
  checkIn: string;
  nights: number;
  price: number;
  status: 'confirmed' | 'checked-in' | 'checked-out';
}
