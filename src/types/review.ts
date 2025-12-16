export interface Review {
  id: string;
  name: string;
  position: string;
  company: string;
  feedback: string;
  linkedinUrl: string;
  photoUrl?: string;
  showOnHomePage: boolean;
}