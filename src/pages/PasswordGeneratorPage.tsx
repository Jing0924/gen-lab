import { useState } from "react";

interface PasswordConfig {
  length: number;
  includeUppercase: boolean;
  includeNumber: boolean;
  includeSymbols: boolean;
  symbols: string;
}

const DEFAULT_SYMBOLS = "!@#$%^&*()_+";

export default function PasswordGeneratorPage() {
  const [config, setConfig] = useState<PasswordConfig>({
    length: 12,
    includeUppercase: true,
    includeNumber: true,
    includeSymbols: true,
    symbols: DEFAULT_SYMBOLS,
  });

  const [password, setPassword] = useState<string>("");

  const generatePassword = () => {
    const symbolPool = config.includeSymbols
      ? [...new Set(config.symbols.trim())].join("")
      : "";
    if (config.includeSymbols && !symbolPool) {
      alert("啟用特殊符號時請至少輸入一個符號");
      return;
    }

    let charset = "abcdefghijklmnopqrstuvwxyz";
    if (config.includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (config.includeNumber) charset += "0123456789";
    if (symbolPool) charset += symbolPool;

    let generatedPassword = "";

    for (let i = 0; i < config.length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generatedPassword += charset[randomIndex];
    }

    setPassword(generatedPassword);
  };
  const [copied, setCopied] = useState<boolean>(false);

  const copyToClipboard = async () => {
    if (password) {
      try {
        await navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
        }, 2000);
      } catch (err) {
        console.error("複製失敗: ", err);
      }
    }
    if (!password) {
      alert("尚未產生密碼");
    }
  };

  return (
    <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-6">
          密碼產生器
        </h1>
        <div className="flex items-center gap-2">
          <div className="flex-[8] bg-slate-800 text-cyan-400 p-4 rounded-lg font-mono text-xl mb-6 break-all">
            {password || "點擊按鈕產生密碼"}
          </div>
          <button
            onClick={copyToClipboard}
            className={`flex-[2] py-2 rounded-lg font-bold transition-colors 
            ${copied
              ? "bg-green-600 text-white "
              : "bg-slate-800 text-cyan-400 hover:bg-indigo-700"}`}
          >
            {copied ? "已複製" : "複製"}
          </button>
        </div>
        <button
          onClick={generatePassword}
          className="w-full mb-3 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
        >
          密碼產生
        </button>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <label className="text-indigo-600 font-bold text-lg">長度</label>
            <span className="text-indigo-600 font-bold text-lg">
              {config.length}
            </span>

            <input
              type="range"
              min="6"
              max="30"
              value={config.length}
              onChange={(e) =>
                setConfig({ ...config, length: parseInt(e.target.value) })
              }
              className="w-80 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            ></input>
          </div>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-slate-600">包含大寫字母</label>
              <input
                type="checkbox"
                checked={config.includeUppercase}
                onChange={(e) =>
                  setConfig({ ...config, includeUppercase: e.target.checked })
                }
                className="w-5 h-5 accent-indigo-600"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-slate-600">包含數字</label>
              <input
                type="checkbox"
                checked={config.includeNumber}
                onChange={(e) =>
                  setConfig({ ...config, includeNumber: e.target.checked })
                }
                className="w-5 h-5 accent-indigo-600"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-slate-600">包含特殊符號</label>
                <input
                  type="checkbox"
                  checked={config.includeSymbols}
                  onChange={(e) =>
                    setConfig({ ...config, includeSymbols: e.target.checked })
                  }
                  className="w-5 h-5 accent-indigo-600"
                />
              </div>
              {config.includeSymbols ? (
                <div>
                  <label
                    htmlFor="password-symbols"
                    className="block text-sm text-slate-600 mb-1"
                  >
                    允許的特殊符號
                  </label>
                  <input
                    id="password-symbols"
                    type="text"
                    value={config.symbols}
                    onChange={(e) =>
                      setConfig({ ...config, symbols: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
  );
}
