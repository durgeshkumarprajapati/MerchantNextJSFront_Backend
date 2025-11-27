import { PaginationSchema } from "./lib/validation";

const testCases = [
    { input: {}, expected: { page: 1, limit: 10 } },
    { input: { page: "2" }, expected: { page: 2, limit: 10 } },
    { input: { page: "0" }, expected: { page: 1, limit: 10 } },
    { input: { page: "-1" }, expected: { page: 1, limit: 10 } },
    { input: { page: "abc" }, expected: { page: 1, limit: 10 } },
    { input: { limit: "20" }, expected: { page: 1, limit: 20 } },
    { input: { limit: "0" }, expected: { page: 1, limit: 10 } },
    { input: { limit: "200" }, expected: { page: 1, limit: 100 } },
];

testCases.forEach(({ input, expected }, index) => {
    const result = PaginationSchema.safeParse(input);
    if (!result.success) {
        console.error(`Test case ${index} failed:`, result.error);
    } else {
        const { page, limit } = result.data;
        if (page !== expected.page || limit !== expected.limit) {
            console.error(
                `Test case ${index} failed. Expected ${JSON.stringify(expected)}, got ${JSON.stringify(
                    result.data
                )}`
            );
        } else {
            console.log(`Test case ${index} passed`);
        }
    }
});
