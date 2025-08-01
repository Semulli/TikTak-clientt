import React, { useState, useMemo } from "react";
import { Table, Tag, Button, Input, Select, Space, Card } from "antd";
import { SearchOutlined, EyeOutlined, FilterOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

// Types
interface OrderData {
  key: string;
  orderNo: string;
  date: string;
  address: string;
  quantity: number;
  subtotal: string;
  status: OrderStatus;
}

type OrderStatus = "Tamamlandı" | "Ləğv edildi" | "Gözləyir" | "Hazırlanır";

// Constants
const ORDER_STATUSES: { value: OrderStatus; label: string; color: string }[] = [
  { value: "Tamamlandı", label: "Tamamlandı", color: "green" },
  { value: "Ləğv edildi", label: "Ləğv edildi", color: "red" },
  { value: "Gözləyir", label: "Gözləyir", color: "orange" },
  { value: "Hazırlanır", label: "Hazırlanır", color: "blue" },
];

// Sample data
const SAMPLE_DATA: OrderData[] = [
  {
    key: "1",
    orderNo: "#321321",
    date: "10.09.2021",
    address: "Zərifə Əliyeva 55, Bakı, Azərbaycan",
    quantity: 10,
    subtotal: "30m/pulsuz",
    status: "Tamamlandı",
  },
  {
    key: "2",
    orderNo: "#321322",
    date: "11.09.2021",
    address: "Nizami küç. 12, Bakı, Azərbaycan",
    quantity: 5,
    subtotal: "25m/pulsuz",
    status: "Ləğv edildi",
  },
  {
    key: "3",
    orderNo: "#321323",
    date: "12.09.2021",
    address: "Təbriz küç. 89, Bakı, Azərbaycan",
    quantity: 8,
    subtotal: "40m/pulsuz",
    status: "Gözləyir",
  },
  {
    key: "4",
    orderNo: "#321324",
    date: "13.09.2021",
    address: "Yasamal ray. 45, Bakı, Azərbaycan",
    quantity: 12,
    subtotal: "50m/pulsuz",
    status: "Hazırlanır",
  },
  {
    key: "5",
    orderNo: "#321325",
    date: "14.09.2021",
    address: "Səbail ray. 78, Bakı, Azərbaycan",
    quantity: 7,
    subtotal: "35m/pulsuz",
    status: "Tamamlandı",
  },
];

// Helper functions
const getStatusColor = (status: OrderStatus): string => {
  return ORDER_STATUSES.find(s => s.value === status)?.color || "default";
};

const formatAddress = (address: string): string => {
  return address.length > 30 ? `${address.substring(0, 30)}...` : address;
};

// Main component
const AccountOrder: React.FC = () => {
  const [searchText, setSearchText] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [data] = useState<OrderData[]>(SAMPLE_DATA);

  // Filtered data based on search and filter
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesSearch = 
        item.orderNo.toLowerCase().includes(searchText.toLowerCase()) ||
        item.address.toLowerCase().includes(searchText.toLowerCase());
      
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [data, searchText, statusFilter]);

  // Handle view details
  const handleViewDetails = (record: OrderData) => {
    console.log("View details for:", record.orderNo);
    // Add your details view logic here
  };

  // Table columns configuration
  const columns: ColumnsType<OrderData> = [
    {
      title: "Sifariş No",
      dataIndex: "orderNo",
      key: "orderNo",
      render: (text: string) => (
        <span style={{ fontWeight: 500, color: "#1890ff" }}>{text}</span>
      ),
    },
    {
      title: "Tarix",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Çatdırılma ünvanı",
      dataIndex: "address",
      key: "address",
      render: (address: string) => (
        <span title={address}>{formatAddress(address)}</span>
      ),
    },
    {
      title: "Məhsul sayı",
      dataIndex: "quantity",
      key: "quantity",
      render: (quantity: number) => (
        <span style={{ fontWeight: 500 }}>{quantity}</span>
      ),
    },
    {
      title: "Subtotal/Çatdırılma",
      dataIndex: "subtotal",
      key: "subtotal",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: ORDER_STATUSES.map(status => ({
        text: status.label,
        value: status.value,
      })),
      onFilter: (value, record) => record.status === value,
      render: (status: OrderStatus) => (
        <Tag color={getStatusColor(status)} style={{ fontWeight: 500 }}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Əməliyyatlar",
      key: "actions",
      width: 120,
      render: (_, record) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetails(record)}
          style={{ padding: 0 }}
        >
          Detallar
        </Button>
      ),
    },
  ];

  return (
    <Card 
      title="Sifarişlərim" 
      extra={
        <Space>
          <Input
            placeholder="Sifariş axtarın..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 200 }}
            allowClear
          />
          <Select
            placeholder="Status filteri"
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
            suffixIcon={<FilterOutlined />}
          >
            <Select.Option value="all">Hamısı</Select.Option>
            {ORDER_STATUSES.map(status => (
              <Select.Option key={status.value} value={status.value}>
                {status.label}
              </Select.Option>
            ))}
          </Select>
        </Space>
      }
    >
      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={false}
        scroll={{ x: 800 }}
        size="middle"
        rowClassName={(record, index) => 
          index % 2 === 0 ? "table-row-even" : "table-row-odd"
        }
        locale={{
          emptyText: "Heç bir sifariş tapılmadı",
        }}
      />
    </Card>
  );
};

export default AccountOrder;