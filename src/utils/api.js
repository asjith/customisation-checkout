import defaultCustomisation from "./defaultCustomisation.json";

export const getMockResponse = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(defaultCustomisation);
    }, 2000);
  });
};
