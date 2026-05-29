/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'projects' | 'services' | 'about' | 'faq' | 'contact';

export interface ProjectData {
  id: string;
  name: string;
  category: string;
  beforeImg: string;
  afterImg: string;
  gallery: string[];
  challenge: string;
  solution: string;
  cost: string;
  duration: string;
  location: string;
}

export interface ServiceData {
  id: string;
  title: string;
  iconName: string;
  image: string;
  description: string;
  features: string[];
}

export interface TestimonyData {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  project: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'layanan' | 'biaya' | 'waktu';
}
