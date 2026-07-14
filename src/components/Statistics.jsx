import { useState, useEffect, useCallback } from 'react';
import { Card, Select, Statistic, Row, Col, Empty, Spin, message } from 'antd';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import dayjs from 'dayjs';
import { getMonthlyStats, getAvailableMonths } from '../db';

// 饼图配色（11 个一级大类 + 兜底）
const COLORS = [
  '#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C',
  '#4DABF7', '#748FFC', '#DA77F2', '#F783AC',
  '#38D9A9', '#FF922B', '#845EF7', '#AAAAAA',
];

export default function Statistics({ refreshKey }) {
  const [selectedMonth, setSelectedMonth] = useState(dayjs().format('YYYY-MM'));
  const [availableMonths, setAvailableMonths] = useState([]);
  const [stats, setStats] = useState({ total: 0, breakdown: [] });
  const [loading, setLoading] = useState(false);

  const loadStats = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMonthlyStats(selectedMonth);
      setStats(data);
      const months = await getAvailableMonths();
      setAvailableMonths(months);
    } catch (error) {
      message.error('加载统计失败：' + error.message);
    }
    setLoading(false);
  }, [selectedMonth]);

  useEffect(() => {
    loadStats();
  }, [loadStats, refreshKey]);

  // 自定义饼图标签
  const renderPieLabel = ({ name, percent }) => {
    if (percent < 0.03) return null;
    return `${name} ${(percent * 100).toFixed(0)}%`;
  };

  // 自定义柱状图提示框
  const renderBarTooltip = (props) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            background: '#fff',
            border: '1px solid #e8e8e8',
            borderRadius: 4,
            padding: '8px 12px',
          }}
        >
          <span style={{ fontWeight: 'bold' }}>{payload[0].payload.name}</span>
          <br />
          <span style={{ color: '#ff4d4f' }}>
            ¥{payload[0].payload.amount.toFixed(2)}
          </span>
        </div>
      );
    }
    return null;
  };

  const monthOptions = [
    { value: dayjs().format('YYYY-MM'), label: '本月' },
    ...availableMonths
      .filter((m) => m !== dayjs().format('YYYY-MM'))
      .map((m) => ({ value: m, label: m })),
  ];

  return (
    <div>
      {/* 月份选择 */}
      <Card
        style={{ marginBottom: 16 }}
        bodyStyle={{ paddingBottom: 0 }}
      >
        <Row justify="space-between" align="middle">
          <Col>
            <Statistic
              title={`${selectedMonth} 总花销`}
              value={stats.total}
              precision={2}
              prefix="¥"
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Col>
          <Col>
            <Select
              value={selectedMonth}
              onChange={setSelectedMonth}
              options={monthOptions}
              style={{ width: 120 }}
            />
          </Col>
        </Row>
      </Card>

      <Spin spinning={loading}>
        {stats.breakdown.length === 0 ? (
          <Card>
            <Empty description="暂无数据，先记一笔吧！" />
          </Card>
        ) : (
          <Row gutter={16}>
            {/* 饼图：分类占比 */}
            <Col xs={24} lg={12}>
              <Card title="花销分类占比" style={{ marginBottom: 16 }}>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={stats.breakdown}
                      cx="50%"
                      cy="50%"
                      outerRadius={110}
                      label={renderPieLabel}
                      dataKey="amount"
                      nameKey="name"
                    >
                      {stats.breakdown.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => `¥${v.toFixed(2)}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </Col>

            {/* 柱状图：分类花销排名 */}
            <Col xs={24} lg={12}>
              <Card title="分类花销排名" style={{ marginBottom: 16 }}>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={[...stats.breakdown].sort(
                      (a, b) => b.amount - a.amount
                    )}
                    layout="vertical"
                    margin={{ left: 20, right: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" unit="元" />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={70}
                    />
                    <Tooltip content={renderBarTooltip} />
                    <Bar dataKey="amount" fill="#4DABF7" radius={[0, 4, 4, 0]}>
                      {stats.breakdown.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>
        )}
      </Spin>
    </div>
  );
}
