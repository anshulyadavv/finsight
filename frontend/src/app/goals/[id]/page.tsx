'use client';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import AppShell from '@/components/layout/AppShell';
import { useGoals } from '@/hooks/useGoals';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import EChart, { getChartTheme } from '@/components/ui/EChart';
import {
  ArrowLeftGlyphIcon,
  PlusGlyphIcon,
  UsersGlyphIcon,
  TargetVaultIcon,
  SparkPulseIcon,
} from '@/components/ui/PremiumIcons';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import AddContributionModal from '@/components/dashboard/AddContributionModal';

const fmt = (n: number) => '₹' + Math.abs(n || 0).toLocaleString('en-IN');

export default function GoalDetailPage({ params }: { params?: { id?: string } }) {
  const routeParams = useParams();
  const id = (routeParams?.id as string) || params?.id || '';
  
  const { user } = useAuth();
  const { theme } = useTheme();
  const { getGoalDetails } = useGoals();
  
  const [data, setData] = useState<{ goal: any, progress: any } | null>(null);
  const [loading, setLoading] = useState(true);
  const [showContribModal, setShowContribModal] = useState(false);

  const fetchDetails = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await getGoalDetails(id);
      setData(res);
    } catch {
      // handled in hook
    } finally {
      setLoading(false);
    }
  }, [id, getGoalDetails]);

  useEffect(() => {
    if (id) {
      fetchDetails();
    }
  }, [id, fetchDetails]);

  const trajectoryOption = useMemo<EChartsOption>(() => {
    const t = getChartTheme(theme === 'dark');
    const saved = data?.progress?.totalSaved ?? 0;
    const target = Number(data?.goal?.targetAmount ?? 0);
    return {
      grid: { left: 10, right: 16, top: 18, bottom: 26, containLabel: true },
      tooltip: {
        trigger: 'axis',
        backgroundColor: t.tooltipBg,
        borderColor: t.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: t.text, fontSize: 12, fontFamily: 'DM Sans, sans-serif' },
        extraCssText: `border-radius: 14px; box-shadow: ${t.tooltipShadow}; padding: 10px 14px;`,
        valueFormatter: (val) => fmt(Number(val ?? 0)),
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['Start', 'Current', 'Target'],
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.textMuted, fontSize: 12, fontWeight: 600, margin: 12 },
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
          name: 'Saved',
          type: 'line',
          smooth: 0.4,
          symbol: 'circle',
          symbolSize: 8,
          data: [0, saved, target],
          lineStyle: { width: 3, color: '#6366f1' },
          itemStyle: { color: '#6366f1', borderColor: t.donutBorder, borderWidth: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(99, 102, 241, 0.35)' },
              { offset: 1, color: 'rgba(99, 102, 241, 0.02)' },
            ]),
          },
        },
      ],
    };
  }, [data, theme]);

  if (loading || !data) return <AppShell><div style={{ padding: 24 }}>Loading...</div></AppShell>;

  const { goal, progress } = data;

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
        {/* Top Nav */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <Link href="/goals" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text2)', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)' }}>
              <ArrowLeftGlyphIcon size={15} />
            </div>
            Back to Goals
          </Link>
        </div>

        {/* Hero Section */}
        <div className="glass" style={{ padding: '30px', borderRadius: '24px', position: 'relative', overflow: 'hidden', marginBottom: '24px' }}>
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{ width: 48, height: 48, borderRadius: '14px', background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                  <TargetVaultIcon size={24} />
                </div>
                <div>
                  <h1 style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.5px', color: 'var(--text)', margin: 0 }}>{goal.title}</h1>
                  <p style={{ margin: '2px 0 0', color: 'var(--text3)', fontSize: '13px' }}>Target deadline: {new Date(goal.deadline).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
            </div>
            
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => setShowContribModal(true)}
              style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '10px 24px', borderRadius: '50px', background: 'var(--accent)', color: '#fff', border: 'none', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 4px 16px var(--accent-dim)' }}>
              <PlusGlyphIcon size={16} /> Add Contribution
            </motion.button>
          </div>

          <div style={{ marginTop: '30px', display: 'flex', gap: '40px' }}>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '5px' }}>Current Progress</div>
              <div style={{ display: 'flex', alignItems: 'end', gap: '10px' }}>
                <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>{fmt(progress.totalSaved)}</div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text3)', paddingBottom: '3px' }}>/ {fmt(goal.targetAmount)}</div>
              </div>
            </div>
            
            <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
            
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '5px' }}>Completion</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--accent2)' }}>{progress.progressPercentage.toFixed(1)}%</div>
              </div>
            </div>

            {progress.projectedCompletionDate && (
              <>
                <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
                <div>
                  <div style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '5px' }}>Forecasted Completion</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
                    <SparkPulseIcon size={16} />
                    <span style={{ fontSize: '16px', fontWeight: 600 }}>{new Date(progress.projectedCompletionDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Progress Bar */}
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginTop: '30px', overflow: 'hidden' }}>
            <motion.div 
              initial={{ width: 0 }} 
              animate={{ width: `${Math.min(progress.progressPercentage, 100)}%` }} 
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent2) 100%)', borderRadius: '4px' }} 
            />
          </div>
        </div>

        {/* Breakdown & Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] gap-6">
          
          {/* Chart */}
          <div className="glass" style={{ padding: '24px', borderRadius: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Trajectory</h3>
            <div style={{ height: 260 }}>
              <EChart option={trajectoryOption} />
            </div>
          </div>

          {/* Members / Contributions */}
          <div className="glass" style={{ padding: '24px', borderRadius: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Contributors</h3>
              <button aria-label="Contributors" style={{ background: 'var(--glass-strong)', border: '1px solid var(--glass-border)', borderRadius: '50%', padding: '6px', color: 'var(--text)', cursor: 'pointer' }}>
                <UsersGlyphIcon size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {goal.members.map((member: any) => {
                const isOwner = member.role === 'owner';
                const contributed = progress.contributionsByUser[member.userId] || 0;
                
                return (
                  <div key={member.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--glass-strong)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--accent-dim)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700 }}>
                        {member.user.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: 600 }}>{member.user.name} {user?.id === member.userId && '(You)'}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text3)' }}>{isOwner ? 'Owner' : 'Contributor'}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent2)' }}>
                      {fmt(contributed)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {showContribModal && <AddContributionModal onClose={() => setShowContribModal(false)} onSuccess={fetchDetails} goalId={id} />}
    </AppShell>
  );
}
