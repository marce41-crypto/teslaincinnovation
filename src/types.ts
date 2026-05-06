export interface Vehicle {
  id: string;
  name: string;
  image: string;
  specs: {
    range: string;
    speed: string;
    topSpeed: string;
  };
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  wallet: {
    balance: number;
    ethAddress: string;
  };
  investments: Investment[];
}

export interface InvestmentPlan {
  id: string;
  name: string;
  minimum: number;
  maximum: number;
  durationDays: number;
  dailyRoi: number;
  category: 'Starter' | 'Pro' | 'Enterprise' | 'Tesla Institutional' | 'Technology' | 'Aerospace' | 'Automotive' | 'Infrastructure' | 'Satellite' | 'Robotics' | 'Energy' | 'Computing' | 'Transportation' | 'Sustainability' | 'Software' | 'Fleet' | 'Artificial Intelligence';
}

export interface Investment {
  id: string;
  planId: string;
  planName: string;
  amount: number;
  startDate: string;
  currentValue: number;
  dailyEarnings: number;
  status: 'active' | 'completed' | 'withdrawn';
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'buy' | 'send' | 'swap';
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  method?: string;
}
