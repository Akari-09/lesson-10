// 気象庁に接続できないときは、先生の指示で false に変える
export const useLiveData = true;

export const forecastBaseUrl = useLiveData
  ? "https://www.jma.go.jp/bosai/forecast/data/forecast"
  : "/forecast";
