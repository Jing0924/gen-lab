import { useState } from "react";

/** 內政部公開之身分證地區碼對照（英文字母 → 二位數值） */
const REGION_CODES: Record<string, number> = {
  A: 10,
  B: 11,
  C: 12,
  D: 13,
  E: 14,
  F: 15,
  G: 16,
  H: 17,
  I: 34,
  J: 18,
  K: 19,
  L: 20,
  M: 21,
  N: 22,
  O: 35,
  P: 23,
  Q: 24,
  R: 25,
  S: 26,
  T: 27,
  U: 28,
  V: 29,
  W: 32,
  X: 30,
  Y: 31,
  Z: 33,
};

/** 身分證首碼戶籍地對照（含歷史行政區劃，字母仍用於檢核） */
const REGION_LABELS: Record<string, string> = {
  A: "台北市",
  B: "台中市",
  C: "基隆市",
  D: "台南市",
  E: "高雄市",
  F: "新北市",
  G: "宜蘭縣",
  H: "桃園市",
  I: "嘉義市",
  J: "新竹縣",
  K: "苗栗縣",
  L: "台中縣（歷史）",
  M: "南投縣",
  N: "彰化縣",
  O: "新竹市",
  P: "雲林縣",
  Q: "嘉義縣",
  R: "台南縣（歷史）",
  S: "高雄縣（歷史）",
  T: "屏東縣",
  U: "花蓮縣",
  V: "台東縣",
  W: "金門縣",
  X: "澎湖縣",
  Y: "陽明山（歷史）",
  Z: "連江縣",
};

const REGION_LETTERS_SORTED = [...Object.keys(REGION_CODES)].sort();

type GenderOption = "random" | 1 | 2;
type RegionOption = "random" | string;

function randomSerial7(): string {
  let s = "";
  for (let i = 0; i < 7; i++) {
    s += String(Math.floor(Math.random() * 10));
  }
  return s;
}

function checksumDigit(
  letter: string,
  gender: 1 | 2,
  serial7: string,
): number {
  const code = REGION_CODES[letter];
  const high = Math.floor(code / 10);
  const low = code % 10;
  const d = [gender, ...serial7.split("").map((c) => parseInt(c, 10))];
  const partial =
    high * 1 +
    low * 9 +
    d[0] * 8 +
    d[1] * 7 +
    d[2] * 6 +
    d[3] * 5 +
    d[4] * 4 +
    d[5] * 3 +
    d[6] * 2 +
    d[7] * 1;
  return (10 - (partial % 10)) % 10;
}

function generateId(
  genderOption: GenderOption,
  regionOption: RegionOption,
): string {
  const letter =
    regionOption === "random"
      ? REGION_LETTERS_SORTED[
          Math.floor(Math.random() * REGION_LETTERS_SORTED.length)
        ]!
      : regionOption;
  const gender: 1 | 2 =
    genderOption === "random"
      ? Math.random() < 0.5
        ? 1
        : 2
      : genderOption;
  const serial7 = randomSerial7();
  const check = checksumDigit(letter, gender, serial7);
  return `${letter}${gender}${serial7}${check}`;
}

export default function NationalIdGeneratorPage() {
  const [id, setId] = useState<string>("");
  const [genderOption, setGenderOption] = useState<GenderOption>("random");
  const [regionOption, setRegionOption] = useState<RegionOption>("random");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    setId(generateId(genderOption, regionOption));
  };

  const copyToClipboard = async () => {
    if (id) {
      try {
        await navigator.clipboard.writeText(id);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("複製失敗: ", err);
      }
    } else {
      alert("尚未產生字號");
    }
  };

  return (
    <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-2">
          身分證字號產生器
        </h1>
        <p className="text-center text-slate-500 text-sm mb-6">
          僅供測試／教育用途，不具任何法律效力。
        </p>
        <div className="flex items-center gap-2">
          <div className="flex-[8] bg-slate-800 text-cyan-400 p-4 rounded-lg font-mono text-xl mb-6 break-all tracking-wider">
            {id || "點擊按鈕產生字號"}
          </div>
          <button
            type="button"
            onClick={copyToClipboard}
            className={`flex-[2] py-2 rounded-lg font-bold transition-colors ${copied ? "bg-green-600 text-white " : "bg-slate-800 text-cyan-400 hover:bg-indigo-700"}`}
          >
            {copied ? "已複製" : "複製"}
          </button>
        </div>
        <button
          type="button"
          onClick={generate}
          className="w-full mb-6 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
        >
          產生字號
        </button>
        <div className="mb-6">
          <label
            htmlFor="region-select"
            className="block text-indigo-600 font-bold text-lg mb-2"
          >
            縣市（地區碼）
          </label>
          <select
            id="region-select"
            value={regionOption}
            onChange={(e) =>
              setRegionOption(
                e.target.value === "random" ? "random" : e.target.value,
              )
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-800 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            <option value="random">隨機</option>
            {REGION_LETTERS_SORTED.map((letter) => (
              <option key={letter} value={letter}>
                {letter} — {REGION_LABELS[letter]}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="space-y-3">
          <legend className="text-indigo-600 font-bold text-lg mb-2">
            性別碼
          </legend>
          <label className="flex items-center justify-between gap-4 text-slate-600">
            <span>隨機（1 男／2 女）</span>
            <input
              type="radio"
              name="gender"
              checked={genderOption === "random"}
              onChange={() => setGenderOption("random")}
              className="w-5 h-5 accent-indigo-600"
            />
          </label>
          <label className="flex items-center justify-between gap-4 text-slate-600">
            <span>男性（1）</span>
            <input
              type="radio"
              name="gender"
              checked={genderOption === 1}
              onChange={() => setGenderOption(1)}
              className="w-5 h-5 accent-indigo-600"
            />
          </label>
          <label className="flex items-center justify-between gap-4 text-slate-600">
            <span>女性（2）</span>
            <input
              type="radio"
              name="gender"
              checked={genderOption === 2}
              onChange={() => setGenderOption(2)}
              className="w-5 h-5 accent-indigo-600"
            />
          </label>
        </fieldset>
    </div>
  );
}
