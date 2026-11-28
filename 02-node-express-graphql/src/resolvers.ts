export const rootValue = {
  hello: ({ name }: { name?: string | null }) => `Hello, ${name ?? "world"}!`,
};
