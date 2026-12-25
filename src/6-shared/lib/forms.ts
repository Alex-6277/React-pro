export const getDuplicateIndexes = (values: string[]) => {
    const seen = new Set<string>();
    const duplicates: number[] = [];

    values.forEach((value, index) => {
        if (seen.has(value)) {
            duplicates.push(index);
        }
        seen.add(value);
    });

    return duplicates;
};

export const formHandler = <T extends object>(values: T) => {
    return new Promise((resolve, reject) => {
        setTimeout(
            () => {
                const rnd = Math.random();
                if (rnd > 0.5) {
                    resolve(values);
                } else {
                    reject(new Error('Something goes wrong'));
                }
            },
            1e3 + Math.random() * 1e3,
        );
    });
};
