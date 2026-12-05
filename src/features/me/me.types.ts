export interface Teacher {
  name: string;
  phone: string;
}

export interface Child {
  id: number;
  name: string;
  birthday: string;
  gender: 'male' | 'female';
  relation: string;
  className: string;
  teachers: Teacher[];
}

export interface Guardian {
  id: number;
  name: string;
  phone: string;
}

export interface Me {
  guardian: Guardian;
  children: Child[];
}
