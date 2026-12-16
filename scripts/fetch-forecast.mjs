// 先生用：気象庁の予報JSONを public/forecast/ に保存し直す
//   npm run fetch-forecast
// 授業の前日か当日の朝に実行して、保存版（useLiveData = false のときに使う）を最新にする。
import { readFile, writeFile, mkdir } from "node:fs/promises";

const BASE = "https://www.jma.go.jp/bosai/forecast/data/forecast";
const OUT = new URL("../public/forecast/", import.meta.url);

const regions = JSON.parse(
  await readFile(new URL("../src/data/regions.json", import.meta.url), "utf-8")
);
// regions.json にある地域（沖縄本島を含む4件）の分を保存する
const codes = [...new Set(regions.map((r) => r.code))];

await mkdir(OUT, { recursive: true });

let failed = 0;
for (const code of codes) {
  try {
    const response = await fetch(`${BASE}/${code}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    await writeFile(new URL(`${code}.json`, OUT), JSON.stringify(data, null, 2) + "\n");
    const head = data[0].timeSeries[0];
    console.log(
      `OK   ${code}  ${head.areas[0].area.name}  予報${head.timeDefines.length}件  ${data[0].reportDatetime}`
    );
  } catch (error) {
    failed++;
    console.error(`FAIL ${code}  ${error.message}`);
  }
}
if (failed > 0) process.exit(1);
