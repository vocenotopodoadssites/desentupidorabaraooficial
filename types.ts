// Added missing React import to provide the namespace for React.ReactNode
import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}
