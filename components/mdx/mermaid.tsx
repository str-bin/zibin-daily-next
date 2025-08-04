"use client";

import { useId, useRef, useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function Mermaid({ chart }: { chart: string }) {
  const id = useId();
  const [svg, setSvg] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const currentChartRef = useRef<string>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (currentChartRef.current === chart || !containerRef.current) return;
    const container = containerRef.current;
    currentChartRef.current = chart;

    async function renderChart() {
      const { default: mermaid } = await import("mermaid");

      try {
        // configure mermaid
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          fontFamily: "inherit",
          themeCSS: "margin: 1.5rem auto 0;",
          theme: resolvedTheme === "dark" ? "dark" : "default",
        });

        const { svg, bindFunctions } = await mermaid.render(
          id,
          chart.replaceAll("\\n", "\n")
        );

        bindFunctions?.(container);
        setSvg(svg);
      } catch (error) {
        console.error("Error while rendering mermaid", error);
      }
    }

    void renderChart();
  }, [chart, id, resolvedTheme]);

  return (
    <Drawer direction="bottom">
      <DrawerTrigger asChild>
        <div
          ref={containerRef}
          dangerouslySetInnerHTML={{ __html: svg }}
          className="cursor-pointer hover:opacity-80 transition-opacity"
          title="点击查看大图"
        />
      </DrawerTrigger>
      <DrawerContent>
        <div className="w-full h-1800">
          <DrawerHeader>
            <DrawerTitle>图表详情</DrawerTitle>
            <DrawerDescription>点击图表可查看完整的大图展示</DrawerDescription>
          </DrawerHeader>
          <div className="overflow-auto h-full">
            <div
              dangerouslySetInnerHTML={{ __html: svg }}
              className="scale-125 origin-top-left w-[80%] h-[100%]"
            />
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <button className="w-full">关闭</button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
