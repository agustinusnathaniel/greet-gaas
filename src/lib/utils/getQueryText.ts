/** Repeated query keys arrive as arrays, which no link of ours produces. */
export const getQueryText = (value: string | Array<string> | undefined) =>
  typeof value === 'string' && value ? value : null;
