import { Card, Form, Select, InputNumber, Button, Space } from 'antd'
import { projectOptions } from '../../data/mock'

export default function Transfer() {
  const [form] = Form.useForm()

  const onFinish = (v: Record<string, unknown>) => {
    console.log('Transfer', v)
  }

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>库存转移</h2>
      <Card style={{ maxWidth: 600 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="fromProject" label="转出项目" rules={[{ required: true }]}>
            <Select placeholder="选择转出项目" options={projectOptions} />
          </Form.Item>
          <Form.Item name="toProject" label="转入项目" rules={[{ required: true }]}>
            <Select placeholder="选择转入项目" options={projectOptions} />
          </Form.Item>
          <Form.Item name="amount" label="转移金额（元）" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} placeholder="请输入金额" />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">提交转移</Button>
              <Button onClick={() => form.resetFields()}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
