'use client';

import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

interface EChartProps {
  option: EChartsOption;
  className?: string;
  style?: React.CSSProperties;
}

export function getChartTheme(isDark: boolean) {
  return {
    text: isDark ? '#e6edf3' : '#0f172a',
    textMuted: isDark ? '#8b949e' : '#64748b',
    gridLine: isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(15, 23, 42, 0.07)',
    tooltipBg: isDark ? 'rgba(22, 27, 34, 0.96)' : 'rgba(255, 255, 255, 0.98)',
    tooltipBorder: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.10)',
    tooltipShadow: isDark
      ? '0 14px 36px rgba(0, 0, 0, 0.5)'
      : '0 14px 36px rgba(15, 23, 42, 0.12)',
    axisPointer: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.04)',
    donutBorder: isDark ? '#131823' : '#ffffff',
  };
}

export default function EChart({ option, className = 'w-full h-full', style }: EChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const instance = echarts.init(el, undefined, { renderer: 'canvas' });
    chartRef.current = instance;

    const observer = new ResizeObserver(() => {
      instance.resize();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      instance.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;
    chartRef.current.setOption(
      {
        animation: !shouldReduceMotion,
        animationDuration: 600,
        animationEasing: 'cubicOut',
        ...option,
      },
      { notMerge: true },
    );
  }, [option, theme, shouldReduceMotion]);

  return <div ref={containerRef} className={className} style={style} />;
}
