import React, { ReactNode } from 'react';

interface PropertyFeatureProps {
  icon: ReactNode;
  value: string;
}

export function PropertyFeature({ icon, value }: PropertyFeatureProps) {
  return (
    <span className="flex items-center">
      {icon}
      {value}
    </span>
  );
}