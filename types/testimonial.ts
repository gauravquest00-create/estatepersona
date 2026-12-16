export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  location: string;
  propertyReference?: string;
  feedback: string;
  image?: string;
  featured?: boolean;
  demoLabel: string;
}

export interface Achievement {
  id: string;
  value: string;
  label: string;
  description: string;
  demoLabel: string;
}
