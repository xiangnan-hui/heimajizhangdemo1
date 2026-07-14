import { useState } from 'react';
import {
  Form,
  InputNumber,
  DatePicker,
  Select,
  Input,
  Button,
  message,
  Card,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { categories } from '../data/categories';
import { addExpense } from '../db';

const { TextArea } = Input;

export default function AddExpense({ onSuccess }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [subCategories, setSubCategories] = useState([]);

  // 当一级分类变化时，更新二级小类选项
  const handleParentChange = (value) => {
    form.setFieldValue('subCategory', undefined);
    const parent = categories.find((c) => c.key === value);
    setSubCategories(parent ? parent.children : []);
  };

  // 提交表单
  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await addExpense({
        amount: values.amount,
        date: values.date.format('YYYY-MM-DD'),
        parentCategory: values.parentCategory,
        subCategory: values.subCategory,
        note: values.note || '',
      });
      message.success('记录成功！');
      form.resetFields();
      setSubCategories([]);
      if (onSuccess) onSuccess();
    } catch (error) {
      message.error('记录失败：' + error.message);
    }
    setLoading(false);
  };

  return (
    <Card title="记一笔" style={{ maxWidth: 500, margin: '0 auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ date: dayjs() }}
      >
        {/* 金额 */}
        <Form.Item
          label="金额（元）"
          name="amount"
          rules={[
            { required: true, message: '请输入金额' },
            { type: 'number', min: 0.01, message: '金额必须大于 0' },
          ]}
        >
          <InputNumber
            prefix="¥"
            placeholder="花了多少钱"
            style={{ width: '100%' }}
            min={0.01}
            step={0.01}
            precision={2}
            size="large"
          />
        </Form.Item>

        {/* 日期 */}
        <Form.Item
          label="日期"
          name="date"
          rules={[{ required: true, message: '请选择日期' }]}
        >
          <DatePicker
            style={{ width: '100%' }}
            size="large"
            allowClear={false}
          />
        </Form.Item>

        {/* 一级分类 */}
        <Form.Item
          label="一级分类"
          name="parentCategory"
          rules={[{ required: true, message: '请选择一级分类' }]}
        >
          <Select
            placeholder="选择大类"
            size="large"
            onChange={handleParentChange}
            options={categories.map((c) => ({
              value: c.key,
              label: `${c.icon} ${c.name}`,
            }))}
          />
        </Form.Item>

        {/* 二级分类 */}
        <Form.Item
          label="二级分类"
          name="subCategory"
          rules={[{ required: true, message: '请选择二级分类' }]}
        >
          <Select
            placeholder={subCategories.length === 0 ? '请先选择一级分类' : '选择小类'}
            size="large"
            disabled={subCategories.length === 0}
            options={subCategories.map((c) => ({
              value: c.key,
              label: c.name,
            }))}
          />
        </Form.Item>

        {/* 备注 */}
        <Form.Item label="备注（选填）" name="note">
          <TextArea
            placeholder="备注信息..."
            rows={2}
            maxLength={100}
            showCount
          />
        </Form.Item>

        {/* 提交按钮 */}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            icon={<PlusOutlined />}
            size="large"
            block
          >
            记录
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
