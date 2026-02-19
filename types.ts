import React from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  result: string;
  image: string;
  tags: string[];
}

export interface Skill {
  title: string;
  description: string;
  icon: React.ReactNode;
}