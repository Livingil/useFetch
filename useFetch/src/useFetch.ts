import { useEffect, useState } from "react";

type Params = Record<string, string | number | boolean | null | undefined>;
type Post = { id: number; title: string };

const fetchData = (url: string) => fetch(url).then((res) => res.json());

const buildUrl = (baseUrl: string, params?: Params) => {
  if (!params) return baseUrl;

  const url = new URL(baseUrl);
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    url.searchParams.set(key, String(value));
  }
  return url.toString();
};

export const useFetch = (url: string) => {
  const [data, setData] = useState<Post[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const run = async (reqUrL: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchData(reqUrL);
      setData(res);
    } catch (e) {
      if (e instanceof Error) setError(e);
      else setError(new Error("Unknown error"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    run(url);
  }, [url]);

  const refetch = ({ params }: { params?: Params }) => {
    const newUrl = buildUrl(url, params);

    return run(newUrl);
  };

  return { data, isLoading, error, refetch };
};
