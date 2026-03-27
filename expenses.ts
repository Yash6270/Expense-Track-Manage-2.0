export interface Expense {
  id: number;
  title: string;
  amount: number;
  date: string; //
}

export interface Earned {
  id: number;
  title: string;
  amount: number;
  date: string;
}

export interface YouOwe {
  id: number;
  name: string;
  amount: number;
  date: string;
}

export interface OtherOwe {
  id: number;
  name: string;
  amount: number;
  date: string;
}


export const expenses: Expense[] = [];
export const earned: Earned[] = [];
export const youOwe: YouOwe[] = [];
export const otherOwe: OtherOwe[] = [];