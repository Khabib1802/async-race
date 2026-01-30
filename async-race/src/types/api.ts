interface Car {
  name: string;
  color: string;
  id: number;
}

type CarParameters = Omit<Car, 'id'>;

type QueryParameter = {
  key: string;
  value: string | number | boolean;
};

type PageCars = {
  cars: Car[];
  totalCount: number;
};

interface Winner {
  wins: number;
  time: number;
  id: number;
}

type WinnerParameters = Omit<Winner, 'id'>;

type PageWinners = {
  winners: Winner[];
  totalCount: number;
};

export type { Car, CarParameters, PageCars, Winner, WinnerParameters, PageWinners, QueryParameter };
