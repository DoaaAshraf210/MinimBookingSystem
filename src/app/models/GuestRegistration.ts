export interface PersonalInformation {
  fullName: string;
  email: string;
  nationalId: string;
  phone: string;
}

export interface StayInfo {
  roomType: string;
  checkIn: string;
  nights: number;
  preferences: string[];
}

export interface Credentials {
  password: string;
  confirmPassword: string;
}

export interface GuestRegistration {
  personalInformation: PersonalInformation;
  stayInfo: StayInfo;
  credentials: Credentials;
}
