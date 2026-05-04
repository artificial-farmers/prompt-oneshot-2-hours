import { useState } from 'react';
import { AlertTriangle, Plus, ArrowLeftRight, FileSpreadsheet } from 'lucide-react';
import {
  Button,
  Card,
  Pill,
  Input,
  Select,
  Badge,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
} from '../../components/primitives';
import { products, branches, getLowStockProducts, getExpiringProducts } from '../../data';
import { formatVND, formatVNDate } from '../../lib/format';

const TABS = ['BY_PRODUCT', 'BY_BRANCH', 'ALERTS'] as const;
type Tab = (typeof TABS)[number];

const TAB_LABELS: Record<Tab, string> = {
  BY_PRODUCT: 'Theo sản phẩm',
  BY_BRANCH: 'Theo chi nhánh',
  ALERTS: 'Cảnh báo BR03 / BR04',
};

function pseudoBranchStock(productStock: number, branchIdx: number): number {
  return Math.max(0, Math.round((productStock / 6) + (branchIdx % 3) * 5 - branchIdx));
}

export default function InventoryManagement() {
  const [activeTab, setActiveTab] = useState<Tab>('BY_PRODUCT');
  const lowStock = getLowStockProducts();
  const expiring = getExpiringProducts(30);
  const branchSubset = branches.slice(0, 6);

  return (
    <>
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-h3-lg text-ink">Quản lý kho hàng</h2>
          <p className="text-body text-ink-soft mt-2">
            {products.length} sản phẩm · {branches.length} chi nhánh (BR12)
          </p>
        </div>
        <div className="flex gap-3">
          <Button>
            <Plus size={16} /> Tạo phiếu nhập
          </Button>
          <Button variant="ghost">
            <ArrowLeftRight size={16} /> Chuyển hàng
          </Button>
          <Button variant="ghost">
            <FileSpreadsheet size={16} /> Xuất Excel
          </Button>
        </div>
      </header>

      <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-card mb-8">
        <AlertTriangle size={18} className="text-amber-700" />
        <p className="text-body text-amber-700">
          {lowStock.length} sản phẩm dưới ngưỡng (BR03) · {expiring.length} sản phẩm sắp hết hạn (BR04)
        </p>
      </div>

      <div className="grid grid-cols-[2fr_1fr_1fr] gap-4 mb-8">
        <Input id="search" placeholder="Tìm sản phẩm..." />
        <Select
          id="branch"
          options={[
            { value: 'all', label: 'Tất cả chi nhánh' },
            ...branches.map((b) => ({ value: b.id, label: b.name })),
          ]}
        />
        <Select
          id="status"
          options={[
            { value: 'all', label: 'Tất cả' },
            { value: 'low', label: 'Tồn kho thấp' },
            { value: 'expiring', label: 'Sắp hết hạn' },
            { value: 'out', label: 'Hết hàng' },
          ]}
        />
      </div>

      <div className="flex gap-2 mb-6">
        {TABS.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-pill border text-sm transition-colors ${
              activeTab === t
                ? 'bg-ink text-bg border-ink'
                : 'bg-surface text-ink-soft border-line hover:border-sage hover:text-sage'
            }`}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      {activeTab === 'BY_PRODUCT' && (
        <Table>
          <THead>
            <TH>Sản phẩm</TH>
            <TH>Tổng tồn</TH>
            {branchSubset.map((b) => (
              <TH key={b.id}>{b.name.replace('PharmacyOnline ', '')}</TH>
            ))}
            <TH>HSD</TH>
          </THead>
          <TBody>
            {products.map((p) => {
              const isLow = p.stock <= p.lowStockThreshold;
              return (
                <TR key={p.id}>
                  <TD>
                    <p>{p.name}</p>
                    <p className="text-caption text-ink-soft">{p.sku}</p>
                  </TD>
                  <TD>
                    <span className={isLow ? 'text-amber-600 font-medium' : 'text-ink'}>
                      {p.stock}
                    </span>
                  </TD>
                  {branchSubset.map((_, idx) => {
                    const v = pseudoBranchStock(p.stock, idx);
                    return (
                      <TD key={idx} className="text-caption">
                        <span
                          className={
                            v === 0
                              ? 'text-red-500'
                              : v <= 10
                                ? 'text-amber-600'
                                : 'text-ink'
                          }
                        >
                          {v}
                        </span>
                      </TD>
                    );
                  })}
                  <TD className="text-caption text-ink-soft">{formatVNDate(p.expiryDate)}</TD>
                </TR>
              );
            })}
          </TBody>
        </Table>
      )}

      {activeTab === 'BY_BRANCH' && (
        <div className="grid grid-cols-3 gap-4">
          {branches.map((b) => {
            const totalSku = products.length;
            const totalValue = products.reduce(
              (sum, p, idx) => sum + p.price * pseudoBranchStock(p.stock, idx),
              0,
            );
            return (
              <Card key={b.id} hoverable className="!min-h-0">
                <p className="text-caption text-ink-soft">{b.city}</p>
                <h3 className="text-h3 text-ink mt-1">{b.name}</h3>
                <p className="text-caption text-ink-soft mt-2">{b.address}</p>
                <div className="flex justify-between mt-6 pt-6 border-t border-line">
                  <div>
                    <p className="text-caption text-ink-soft">Tổng SKU</p>
                    <p className="font-serif text-h3 text-ink">{totalSku}</p>
                  </div>
                  <div>
                    <p className="text-caption text-ink-soft">Giá trị tồn</p>
                    <p className="font-serif text-h3 text-ink">{formatVND(totalValue)}</p>
                  </div>
                </div>
                <p className="text-caption text-ink-soft mt-3">{b.staffCount} nhân viên</p>
              </Card>
            );
          })}
        </div>
      )}

      {activeTab === 'ALERTS' && (
        <div className="space-y-4">
          {[...lowStock.map((p) => ({ p, reason: 'BR03' as const })), ...expiring.map((p) => ({ p, reason: 'BR04' as const }))].map(
            ({ p, reason }, i) => (
              <Card key={`${p.id}-${i}`} hoverable={false} className="!min-h-0 !flex-row gap-4 items-center">
                <div className="w-12 h-12 rounded-card bg-amber-50 text-amber-700 flex items-center justify-center">
                  <AlertTriangle size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-body text-ink font-medium">{p.name}</p>
                    <Badge tone={reason === 'BR03' ? 'processing' : 'rejected'}>{reason}</Badge>
                  </div>
                  <p className="text-caption text-ink-soft">
                    {reason === 'BR03'
                      ? `Tồn kho còn ${p.stock} đơn vị (ngưỡng ${p.lowStockThreshold}).`
                      : `HSD ${formatVNDate(p.expiryDate)} — còn dưới 30 ngày.`}
                  </p>
                </div>
                <Pill className="self-center">{formatVND(p.price)}</Pill>
                <Button>Đặt nhập</Button>
              </Card>
            ),
          )}
        </div>
      )}
    </>
  );
}
