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

export interface School {
  name: string;
  address: string;
  hotline: string;
  logoUrl: string | null;
}

export interface Guardian {
  id: number;
  name: string;
  phone: string;
}

export interface Me {
  guardian: Guardian;
  school: School;
  children: Child[];
}
