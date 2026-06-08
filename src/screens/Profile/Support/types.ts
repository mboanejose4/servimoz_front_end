export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactOption {
  icon: string;
  title: string;
  description: string;
  actionText: string;
  onPress: () => void;
}

export interface ResourceLink {
  icon: string;
  text: string;
  onPress: () => void;
}