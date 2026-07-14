import { useState } from 'react';
import { ConfigProvider, Tabs, Layout, Typography } from 'antd';
import {
  PlusCircleOutlined,
  UnorderedListOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import zhCN from 'antd/locale/zh_CN';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import Statistics from './components/Statistics';
import './App.css';

// dayjs 设为中文
dayjs.locale('zh-cn');

const { Header, Content } = Layout;

function App() {
  const [activeTab, setActiveTab] = useState('add');
  // 记录后触发列表和统计刷新
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAddSuccess = () => {
    setRefreshKey((k) => k + 1);
    setActiveTab('list');
  };

  const tabItems = [
    {
      key: 'add',
      label: (
        <span>
          <PlusCircleOutlined />
          记一笔
        </span>
      ),
      children: <AddExpense onSuccess={handleAddSuccess} />,
    },
    {
      key: 'list',
      label: (
        <span>
          <UnorderedListOutlined />
          账单
        </span>
      ),
      children: <ExpenseList refreshKey={refreshKey} />,
    },
    {
      key: 'stats',
      label: (
        <span>
          <PieChartOutlined />
          统计
        </span>
      ),
      children: <Statistics refreshKey={refreshKey} />,
    },
  ];

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#FF6B6B',
          borderRadius: 6,
        },
      }}
    >
      <Layout className="app-layout">
        <Header className="app-header">
          <Typography.Title
            level={3}
            style={{
              margin: 0,
              color: '#fff',
              textAlign: 'center',
              letterSpacing: 4,
            }}
          >
            🐴 黑马记账
          </Typography.Title>
        </Header>
        <Content className="app-content">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            centered
            size="large"
            tabBarStyle={{ marginBottom: 24 }}
          />
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
