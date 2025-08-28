
export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}
