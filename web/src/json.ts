// The server's JSON, typed as the API handlers send it. It isn't checked at run time.

export async function readJson<T>(res: Response): Promise<T> {
  return (await res.json()) as T
}

export function parseJson<T>(text: string): T {
  return JSON.parse(text) as T
}
