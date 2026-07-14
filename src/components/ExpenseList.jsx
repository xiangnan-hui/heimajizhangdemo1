import { useState, useEffect, useCallback } from 'react';
import {
  Table,
  Tag,
  Button,
  Popconfirm,
  Select,
  Empty,
  message,
  Card,
  Space,
  Statistic,
} from 'antd';
import { DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { categories } from '../data/categories';
import { getExpensesByMonth, getAvailableMonths, deleteExpense } from '../db';

// 构建分类图标映射
const categoryIconMap = {};
categories.forEach((c) => {
  categoryIconMap[c.key] = c.icon;
});

export default function ExpenseList({ refreshKey }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(dayjs().format('YYYY-MM'));
  const [availableMonths, setAvailableMonths] = useState([]);

  // 加载数据
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getExpensesByMonth(selectedMonth);
      setExpenses(data);
      const months = await getAvailableMonths();
      setAvailableMonths(months);
    } catch (error) {
      message.error('加载失败：' + error.message);
    }
    setLoading(false);
  }, [selectedMonth]);

  useEffect(() => {
    loadData();
  }, [loadData, refreshKey]);

  // 删除记录
  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      message.success('已删除');
      loadData();
    } catch (error) {
      message.error('删除失败：' + error.message);
    }
  };

  // 计算当月总花销
  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  // 表格列定义
  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      width: 120,
      sorter: (a, b) => a.date.localeCompare(b.date),
      render: (date) => <span style={{ whiteSpace: 'nowrap' }}>{date}</span>,
    },
    {
      title: '分类',
      key: 'category',
      width: 180,
      render: (_, record) => {
        const icon = categoryIconMap[record.parentCategory] || '📦';
        return (
          <span>
            {icon} {record.parentCategory}
            <span style={{ color: '#999', marginLeft: 4 }}>›</span>
            <span style={{ color: '#666', marginLeft: 4 }}>
              {record.subCategory}
            </span>
          </span>
        );
      },
    },
    {
      title: '金额',
      dataIndex: 'amount',
      width: 120,
      align: 'right',
      sorter: (a, b) => a.amount - b.amount,
      render: (amount) => (
        <span style={{ color: '#ff4d4f', fontWeight: 'bold', fontSize: 16 }}>
          ¥{amount.toFixed(2)}
        </span>
      ),
    },
    {
      title: '备注',
      dataIndex: 'note',
      ellipsis: true,
      render: (note) =>
        note ? (
          <span style={{ color: '#999' }}>{note}</span>
        ) : (
          <span style={{ color: '#ddd' }}>-</span>
        ),
    },
    {
      title: '操作',
      width: 80,
      align: 'center',
      render: (_, record) => (
        <Popconfirm
          title="确定删除这条记录吗？"
          onConfirm={() => handleDelete(record.id)}
          okText="确定"
          cancelText="取消"
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            size="small"
          />
        </Popconfirm>
      ),
    },
  ];

  // 月份选择器选项
  const monthOptions = [
    { value: dayjs().format('YYYY-MM'), label: '本月' },
    ...availableMonths
      .filter((m) => m !== dayjs().format('YYYY-MM'))
      .map((m) => ({ value: m, label: m })),
  ];

  return (
    <Card
      title="账单"
      extra={
        <Space>
          <Select
            value={selectedMonth}
            onChange={setSelectedMonth}
            options={monthOptions}
            style={{ width: 120 }}
          />
          <Button
            icon={<ReloadOutlined />}
            onClick={loadData}
            loading={loading}
          >
            刷新
          </Button>
        </Space>
      }
    >
      {/* 月度总花销 */}
      <div style={{ marginBottom: 16 }}>
        <Statistic
          title={`${selectedMonth} 总花销`}
          value={totalAmount}
          precision={2}
          prefix="¥"
          valueStyle={{ color: '#ff4d4f' }}
        />
      </div>

      {/* 账单表格 */}
      <Table
        columns={columns}
        dataSource={expenses}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 15, showSizeChanger: false, showTotal: (t) => `共 ${t} 条` }}
        locale={{ emptyText: <Empty description="暂无账单记录，快去记一笔吧！" /> }}
        size="middle"
        scroll={{ x: 600 }}
      />
    </Card>
  );
}
