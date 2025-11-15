export const createId = (header: string, name: string): string => {
    return (
        header +
        '-' +
        Math.floor(Math.random() * 100) +
        '-' +
        name +
        '-' +
        Math.floor(Math.random() * 100)
    );
};
