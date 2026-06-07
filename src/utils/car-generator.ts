import { CAR_BRANDS, CAR_MODELS, MAX_COLOR_VALUE } from '../constants/constants';

const generateCarName = (): string => {
  const brand = CAR_BRANDS[Math.floor(Math.random() * CAR_BRANDS.length)];
  const model = CAR_MODELS[Math.floor(Math.random() * CAR_MODELS.length)];
  return `${brand} ${model}`;
};

const generateCarColor = (): string => {
  const hexadecimal = 16;
  const randomColorNumber = Math.floor(Math.random() * MAX_COLOR_VALUE + 1);
  const hexColor = randomColorNumber.toString(hexadecimal);
  return `#${hexColor}`;
};

export { generateCarName, generateCarColor };
