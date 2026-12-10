'use client';
import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { predictionsApi, dashboardApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import AppShell from '@/components/layout/AppShell';
import EChart, { getChartTheme } from '@/components/ui/EChart';
import {
  TrendDownGlyphIcon,
  AlertGlyphIcon,
  RefreshGlyphIcon,
  SparkPulseIcon,
  WalletGlyphIcon,
  TargetVaultIcon,
  NetWorthLayersIcon,
} from '@/components/ui/PremiumIcons';

const fmt = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const COLORS = ['#6366f1','#10b981','#3b82f6','#f59e0b','#f43f5e','#a855f7','#94a3b8','#34d399'];

export default function PredictionsPage() {
  const { user, loading: authLoading } = useAuth();
  const { theme } = useTheme();
  const [pred,       setPred]       = useState<any>(null);
  const [flow,       setFlow]       = useState<any[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [p,mf] = await Promise.allSettled([predictionsApi.get(), dashboardApi.moneyFlow(6)]);
      if(p.status==='fulfilled')  setPred(p.value.data.data);
      if(mf.status==='fulfilled') setFlow(mf.value.data.data||[]);
    } catch(e){console.error(e);}
    finally{setLoading(false);}
  };

  useEffect(() => { load(); }, []);

  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const savingsRate = pred?.projectedIncome>0 ? ((pred.projectedSavings/pred.projectedIncome)*100).toFixed(1) : '0.0';
  const pct         = pred?.projectedIncome>0 ? Math.min(100,(pred.projectedExpense/pred.projectedIncome)*100) : 0;

  const categoryOption = useMemo<EChartsOption>(() => {
    const t = getChartTheme(theme === 'dark');
    const items = pred?.categoryForecasts || [];
    return {
      grid: { left: 10, right: 18, top: 8, bottom: 16, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: t.axisPointer } },
        backgroundColor: t.tooltipBg,
        borderColor: t.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: t.text, fontSize: 12, fontFamily: 'DM Sans, sans-serif' },
        extraCssText: `border-radius: 14px; box-shadow: ${t.tooltipShadow}; padding: 8px 12px;`,
        valueFormatter: (val) => fmt(Number(val ?? 0)),
      },
      xAxis: {
        type: 'value',
        splitNumber: 3,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: t.gridLine, type: 'dashed' } },
        axisLabel: {
          color: t.textMuted,
          fontSize: 11,
          formatter: (v: number) => (v >= 1000 ? `₹${Math.round(v / 1000)}k` : `₹${v}`),
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: items.map((c: any) => c.category),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text, fontSize: 12, fontWeight: 500 },
      },
      series: [
        {
          name: 'Projected',
          type: 'bar',
          barMaxWidth: 18,
          data: items.map((c: any, i: number) => ({
            value: c.projectedAmount,
            itemStyle: {
              borderRadius: [0, 8, 8, 0],
              color: COLORS[i % COLORS.length],
            },
          })),
        },
      ],
    };
  }, [pred, theme]);

  const historyOption = useMemo<EChartsOption>(() => {
    const t = getChartTheme(theme === 'dark');
    return {
      grid: { left: 10, right: 14, top: 34, bottom: 16, containLabel: true },
      tooltip: {
        trigger: 'axis',
        backgroundColor: t.tooltipBg,
        borderColor: t.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: t.text, fontSize: 12, fontFamily: 'DM Sans, sans-serif' },
        extraCssText: `border-radius: 14px; box-shadow: ${t.tooltipShadow}; padding: 10px 14px;`,
        valueFormatter: (val) => fmt(Number(val ?? 0)),
      },
      legend: {
        top: 0,
        right: 0,
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        textStyle: { color: t.textMuted, fontSize: 12 },
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: flow.map((f: any) => f.label),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.textMuted, fontSize: 11, margin: 12 },
      },
      yAxis: {
        type: 'value',
        splitNumber: 3,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: t.gridLine, type: 'dashed' } },
        axisLabel: {
          color: t.textMuted,
          fontSize: 11,
          formatter: (v: number) => (v >= 1000 ? `₹${Math.round(v / 1000)}k` : `₹${v}`),
        },
      },
      series: [
        {
          name: 'Income',
          type: 'line',
          smooth: 0.35,
          symbolSize: 7,
          data: flow.map((f: any) => f.income),
          lineStyle: { width: 2.5, color: '#10b981' },
          itemStyle: { color: '#10b981' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(16, 185, 129, 0.22)' },
              { offset: 1, color: 'rgba(16, 185, 129, 0)' },
            ]),
          },
        },
        {
          name: 'Expenses',
          type: 'line',
          smooth: 0.35,
          symbolSize: 7,
          data: flow.map((f: any) => f.expenses),
          lineStyle: { width: 2.5, color: '#fb7185' },
          itemStyle: { color: '#fb7185' },
        },
        {
          name: 'Net',
          type: 'line',
          smooth: 0.35,
          showSymbol: false,
          data: flow.map((f: any) => f.net),
          lineStyle: { width: 2, type: 'dashed', color: '#f59e0b' },
          itemStyle: { color: '#f59e0b' },
        },
      ],
    };
  }, [flow, theme]);

  if (authLoading||!user) return null;

  return (
    <AppShell>
      <div style={{ padding:'20px 24px 0' }}>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h1 style={{ fontSize:'26px',fontWeight:700,letterSpacing:'-0.5px',color:'var(--text)',margin:0 }}>Predictions</h1>
            <p style={{ fontSize:'13px',color:'var(--text2)',marginTop:'3px' }}>
              AI forecast for {pred?.nextMonthLabel||'next month'} · Method: <span style={{ color:'var(--accent)',fontWeight:600 }}>{pred?.method?.replace(/_/g,' ')||'—'}</span>
            </p>
          </div>
          <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }} onClick={refresh}
            style={{ display:'flex',alignItems:'center',gap:'7px',padding:'9px 18px',borderRadius:'50px',background:'var(--glass)',color:'var(--text)',border:'1px solid var(--glass-border)',fontSize:'13.5px',fontWeight:500,cursor:'pointer',fontFamily:'inherit' }}>
            <RefreshGlyphIcon size={14} className={refreshing ? 'animate-spin' : ''} /> Recalculate
          </motion.button>
        </div>

        {/* Budget warning */}
        {pred?.budgetWarning && (
          <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }}
            style={{ background:'var(--accent3-dim)',border:'1px solid var(--accent3)',borderRadius:'14px',padding:'13px 18px',marginBottom:'18px',display:'flex',alignItems:'center',gap:'12px',color:'var(--accent3)' }}>
            <AlertGlyphIcon size={18}/>
            <span style={{ fontSize:'14px',fontWeight:500,color:'var(--accent3)' }}>Overspending risk — Projected expenses exceed income for {pred.nextMonthLabel}</span>
          </motion.div>
        )}

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {[
            { label:'Projected Income',   val:pred?fmt(pred.projectedIncome):'—',  icon:<span style={{ color:'var(--accent2)',display:'inline-flex' }}><WalletGlyphIcon size={16}/></span>,  bg:'var(--accent2-dim)', color:'var(--accent2)' },
            { label:'Projected Expenses', val:pred?fmt(pred.projectedExpense):'—', icon:<span style={{ color:'var(--accent3)',display:'inline-flex' }}><TrendDownGlyphIcon size={16}/></span>, bg:'var(--accent3-dim)', color:'var(--accent3)' },
            { label:'Projected Savings',  val:pred?fmt(pred.projectedSavings):'—', icon:<span style={{ color:'var(--accent)',display:'inline-flex' }}><NetWorthLayersIcon size={16}/></span>,  bg:'var(--accent-dim)',  color: pred?.projectedSavings>=0?'var(--accent2)':'var(--accent3)' },
            { label:'Savings Rate',       val:`${savingsRate}%`,                   icon:<span style={{ color:'var(--accent)',display:'inline-flex' }}><TargetVaultIcon size={16}/></span>,     bg:'var(--accent-dim)',  color:'var(--accent)' },
          ].map((s,i)=>(
            <motion.div key={s.label} initial={{ opacity:0,y:14 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.05 }} className="glass" style={{ padding:'18px' }}>
              <div style={{ display:'flex',alignItems:'center',gap:'10px',marginBottom:'10px' }}>
                <div style={{ width:34,height:34,borderRadius:'9px',background:s.bg,display:'flex',alignItems:'center',justifyContent:'center' }}>{s.icon}</div>
                <span style={{ fontSize:'12px',color:'var(--text2)',fontWeight:500 }}>{s.label}</span>
              </div>
              {loading ? <div className="skeleton" style={{ height:24,width:'70%' }}/> : (
                <div style={{ fontSize:'22px',fontWeight:700,color:s.color,letterSpacing:'-0.5px' }}>{s.val}</div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.1 }} className="glass" style={{ padding:'22px',marginBottom:'16px' }}>
          <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'14px' }}>
            <div style={{ display:'flex',alignItems:'center',gap:'10px',color:'var(--accent)' }}>
              <SparkPulseIcon size={18}/>
              <span style={{ fontSize:'15px',fontWeight:700,color:'var(--text)' }}>Expense Budget Utilization</span>
            </div>
            {pred && (
              <span style={{ fontSize:'13px',color:'var(--text2)' }}>
                Confidence: <span style={{ fontWeight:600,color:Number(pred.confidenceScore)>0.75?'var(--accent2)':'var(--amber)' }}>{(Number(pred.confidenceScore)*100).toFixed(0)}%</span>
              </span>
            )}
          </div>
          <div style={{ display:'flex',alignItems:'center',gap:'14px',marginBottom:'8px' }}>
            <span style={{ fontSize:'12px',color:'var(--text3)',whiteSpace:'nowrap' }}>₹0</span>
            <div style={{ flex:1,height:'10px',background:'var(--glass-strong)',borderRadius:'10px',overflow:'hidden' }}>
              <motion.div initial={{ width:0 }} animate={{ width:`${pct.toFixed(1)}%` }} transition={{ delay:0.3,duration:0.9,ease:'easeOut' }}
                style={{ height:'100%',background:pct>90?'linear-gradient(90deg,var(--accent3),#fca5a5)':pct>70?'linear-gradient(90deg,var(--amber),#fde68a)':'linear-gradient(90deg,var(--accent),var(--accent2))',borderRadius:'10px' }}/>
            </div>
            <span style={{ fontSize:'12px',color:'var(--text3)',whiteSpace:'nowrap' }}>{pred?fmt(pred.projectedIncome):'—'}</span>
          </div>
          <div style={{ textAlign:'center',fontSize:'13px',color:'var(--text2)' }}>
            <span style={{ fontWeight:600,color:pct>90?'var(--accent3)':pct>70?'var(--amber)':'var(--accent2)' }}>{pct.toFixed(1)}%</span> of projected income will be spent
          </div>
        </motion.div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 mb-4">
          <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.12 }} className="glass" style={{ padding:'22px' }}>
            <p style={{ fontSize:'15px',fontWeight:700,color:'var(--text)',marginBottom:'16px' }}>Category Forecast</p>
            {loading ? <div className="skeleton" style={{ height:240 }}/> : !pred?.categoryForecasts?.length ? (
              <div style={{ height:240,display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text3)',fontSize:'14px' }}>Not enough data yet</div>
            ) : (
              <div style={{ height:240 }}>
                <EChart option={categoryOption} />
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.14 }} className="glass" style={{ padding:'22px' }}>
            <p style={{ fontSize:'15px',fontWeight:700,color:'var(--text)',marginBottom:'16px' }}>6-Month History</p>
            {loading ? <div className="skeleton" style={{ height:240 }}/> : !flow.length ? (
              <div style={{ height:240,display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text3)',fontSize:'14px' }}>Not enough data yet</div>
            ) : (
              <div style={{ height:240 }}>
                <EChart option={historyOption} />
              </div>
            )}
          </motion.div>
        </div>

        {/* Category table */}
        {pred?.categoryForecasts?.length>0 && (
          <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.16 }} className="glass-static" style={{ overflow:'hidden',marginBottom:'24px' }}>
            <div style={{ padding:'16px 22px',borderBottom:'1px solid var(--glass-border)',fontSize:'14px',fontWeight:700,color:'var(--text)' }}>Detailed Category Breakdown</div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'0',padding:'10px 22px 4px',fontSize:'11px',fontWeight:600,color:'var(--text3)',textTransform:'uppercase',letterSpacing:'0.5px' }}>
              <span>Category</span><span style={{ textAlign:'center' }}>Projected</span><span style={{ textAlign:'right' }}>Share</span>
            </div>
            {pred.categoryForecasts.map((cf:any,i:number)=>{
              const pct2=pred.projectedExpense>0?((cf.projectedAmount/pred.projectedExpense)*100).toFixed(1):'0.0';
              return (
                <div key={i} style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'0',padding:'12px 22px',borderTop:'1px solid var(--glass-border)',alignItems:'center' }}
                  onMouseEnter={e=>(e.currentTarget.style.background='var(--glass-hover)')}
                  onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                  <div style={{ display:'flex',alignItems:'center',gap:'10px' }}>
                    <div style={{ width:10,height:10,borderRadius:'50%',background:COLORS[i%COLORS.length]}}/>
                    <span style={{ fontSize:'13.5px',fontWeight:500,color:'var(--text)' }}>{cf.category}</span>
                  </div>
                  <div style={{ textAlign:'center',fontSize:'13.5px',fontWeight:700,color:'var(--text)' }}>{fmt(cf.projectedAmount)}</div>
                  <div style={{ display:'flex',alignItems:'center',gap:'10px',justifyContent:'flex-end' }}>
                    <div style={{ flex:1,maxWidth:70,height:5,background:'var(--glass-strong)',borderRadius:'10px',overflow:'hidden' }}>
                      <div style={{ height:'100%',width:`${pct2}%`,background:COLORS[i%COLORS.length],borderRadius:'10px' }}/>
                    </div>
                    <span style={{ fontSize:'12px',color:'var(--text2)',minWidth:32,textAlign:'right' }}>{pct2}%</span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </AppShell>
  );
}
