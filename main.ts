import { mkdirSync, writeFileSync } from "node:fs";

// One number, one reason: crowded Binance longs (68.7% of futures
// accounts on 14 Dec) sitting in a downtrend are fuel for forced
// selling if the day's low breaks, rather than a dip-buying bid.
const line: string =
  "BTC $44,640 next Friday (Dec 18): 69% of Binance futures accounts are still long into a downtrend, so breaking today's low forces liquidations, not dip-buying.";

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // The brief asks for one number: exactly one dollar figure, so the
  // trigger level is described in words instead of as a second price.
  const dollarFigures = text.match(/\$\d[\d,]*/g) ?? [];
  if (dollarFigures.length !== 1) {
    throw new Error(
      `entry must contain exactly one $ figure, got ${dollarFigures.length}`,
    );
  }
  if (!text.includes("Dec 18")) {
    throw new Error("entry must name the Friday date (Dec 18)");
  }
}

validateGate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
