export type AppUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profilePhoto?: string;
  verificationLevel: string;
};

export type AppTrip = {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  flexibility: string;
  status: string;
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  read: boolean;
  type: string;
  createdAt: string;
};