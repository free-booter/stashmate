import {
  Button,
  Cell,
  DatetimePicker,
  Form,
  Input,
  Popup,
  Switch,
  Uploader,
} from "@taroify/core";
import Toast from "@taroify/core/toast/toast";
import { View } from "@tarojs/components";
import { useState } from "react";

export default function ItemForm() {
  const [openDatePicker, setOpenDatePicker] = useState(false);
  return (
    <div className="mt-4">
      <Form>
        <Toast id="toast" />
        <Cell.Group inset>
          <Form.Item
            name="name"
            rules={[{ required: true, message: "请输入物品名称" }]}
          >
            <Form.Label>物品名称</Form.Label>
            <Form.Control>
              <Input placeholder="请输入" />
            </Form.Control>
          </Form.Item>
          <Form.Item
            name="price"
            rules={[{ required: true, message: "请输入价格" }]}
          >
            <Form.Label>价格</Form.Label>
            <Form.Control>
              <Input placeholder="请输入" />
            </Form.Control>
          </Form.Item>
          <Form.Item
            name="pic"
            rules={[{ required: true, message: "请上传图片" }]}
          >
            <Form.Label>图片</Form.Label>
            <Form.Control>
              <Uploader />
            </Form.Control>
          </Form.Item>
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请填写用户名" }]}
          >
            <Form.Label>到期提醒</Form.Label>
            <Form.Control>
              <Switch size="24" />
            </Form.Control>
          </Form.Item>
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请填写用户名" }]}
          >
            <Form.Label>提前天数</Form.Label>
            <Form.Control>
              <Input type="number" placeholder="请输入整数" />
            </Form.Control>
          </Form.Item>
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请填写用户名" }]}
          >
            <Form.Label>保质期</Form.Label>
            <Form.Control>
              <Input type="number" placeholder="请输入整数" />
            </Form.Control>
          </Form.Item>

          <Form.Item
            name="username"
            rules={[{ required: true, message: "请填写用户名" }]}
          >
            <Form.Label>生产日期</Form.Label>
            <Form.Control>
              <Input
                placeholder="请选择"
                disabled
                onClick={() => setOpenDatePicker(true)}
              />
            </Form.Control>
          </Form.Item>
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请填写用户名" }]}
          >
            <Form.Label>到期时间</Form.Label>
            <Form.Control>
              <Input placeholder="请输入" />
            </Form.Control>
          </Form.Item>
        </Cell.Group>
        <View style={{ margin: "16px" }}>
          <Button shape="round" block color="primary" formType="submit">
            提交
          </Button>
        </View>
      </Form>
      <Popup open={openDatePicker} placement="bottom">
        <DatetimePicker type="date">
          <DatetimePicker.Toolbar>
            <DatetimePicker.Button onClick={() => setOpenDatePicker(false)}>
              取消
            </DatetimePicker.Button>
            <DatetimePicker.Title>选择年月日</DatetimePicker.Title>
            <DatetimePicker.Button onClick={() => setOpenDatePicker(false)}>
              确认
            </DatetimePicker.Button>
          </DatetimePicker.Toolbar>
        </DatetimePicker>
      </Popup>
    </div>
  );
}
