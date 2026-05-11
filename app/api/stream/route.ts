import { createReadStream } from "fs";
import { join } from "path";
import { createInterface } from "readline";

export const dynamic = "force-dynamic";

interface Sample {
  timestamp: string;
  sampleNum: number;
  ch1: string;
  ch2: string;
  ch3: string;
  ch4: string;
}

function parseLine(line: string): Sample[] {
  const bangIndex = line.indexOf("!");
  if (bangIndex === -1) return [];

  const timestamp = line.slice(0, bangIndex).trim();
  const rest = line.slice(bangIndex);
  const segments = rest.split("!").filter((s) => s.length >= 26);

  return segments.map((segment) => {
    const sampleNum = (segment.charCodeAt(0) << 8) | segment.charCodeAt(1);
    return {
      timestamp,
      sampleNum,
      ch1: segment.slice(2, 8),
      ch2: segment.slice(8, 14),
      ch3: segment.slice(14, 20),
      ch4: segment.slice(20, 26),
    };
  });
}

export async function GET() {
  const filePath = join(
    process.cwd(),
    "app",
    "input-sattva-2018-Sep-18-10-17-01.txt",
  );

  const stream = new ReadableStream({
    async start(controller) {
      const fileStream = createReadStream(filePath, { encoding: "utf-8" });
      const rl = createInterface({ input: fileStream, crlfDelay: Infinity });
      const encoder = new TextEncoder();

      let batch: Sample[] = [];
      const batchSize = 100;
      const intervalMs = 100; // 1000 samples/sec pacing

      for await (const line of rl) {
        const samples = parseLine(line);
        for (const sample of samples) {
          batch.push(sample);
          if (batch.length >= batchSize) {
            controller.enqueue(encoder.encode(JSON.stringify(batch) + "\n"));
            batch = [];
            // Pace the stream to simulate real-time acquisition
            await new Promise((r) => setTimeout(r, intervalMs));
          }
        }
      }

      if (batch.length > 0) {
        controller.enqueue(encoder.encode(JSON.stringify(batch) + "\n"));
      }

      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson",
      "Cache-Control": "no-cache",
    },
  });
}
