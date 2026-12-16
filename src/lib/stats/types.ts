export interface StatStep {
  label: string;
  latex: string;
  note: string;
}

export interface StatResult<T> {
  value: T;
  steps: StatStep[];
}

export interface GroupedClass {
  lower: number;
  upper: number;
  frequency: number;
}
