export const testApi = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(66666);
    }, 2000);
  });
};
