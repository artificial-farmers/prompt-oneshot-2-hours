import { useState } from 'react';
import { Plus, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import {
  Button,
  Card,
  Badge,
  Input,
  Select,
  Textarea,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
} from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import { products, PRODUCT_CATEGORIES } from '../../data';
import { formatVND, formatVNDate } from '../../lib/format';

export default function ProductManagement() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-h3-lg text-ink">Quản lý sản phẩm</h2>
          <p className="text-body text-ink-soft mt-2">{products.length} sản phẩm trên hệ thống</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} /> Thêm sản phẩm
        </Button>
      </header>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Input id="search" placeholder="Tìm theo tên, SKU..." />
        <Select
          id="category"
          options={[
            { value: 'all', label: 'Tất cả danh mục' },
            ...PRODUCT_CATEGORIES.map((c) => ({ value: c.id, label: c.label })),
          ]}
        />
        <Select
          id="stock"
          options={[
            { value: 'all', label: 'Tất cả tồn kho' },
            { value: 'low', label: 'Tồn kho thấp (BR03)' },
            { value: 'expiring', label: 'Sắp hết hạn (BR04)' },
          ]}
        />
      </div>

      <Table>
        <THead>
          <TH>Sản phẩm</TH>
          <TH>SKU</TH>
          <TH>Danh mục</TH>
          <TH>Giá</TH>
          <TH>Tồn kho</TH>
          <TH>HSD</TH>
          <TH>Loại</TH>
          <TH></TH>
        </THead>
        <TBody>
          {products.map((p) => {
            const isLow = p.stock <= p.lowStockThreshold;
            const days = Math.round(
              (new Date(p.expiryDate).getTime() - new Date('2026-05-04').getTime()) / 86400000,
            );
            const isExpiring = days < 30;
            return (
              <TR key={p.id}>
                <TD>
                  <div className="flex items-center gap-3">
                    <ProductImage size="sm" />
                    <div>
                      <p>{p.name}</p>
                      <p className="text-caption text-ink-soft">{p.brand}</p>
                    </div>
                  </div>
                </TD>
                <TD className="text-caption text-ink-soft">{p.sku}</TD>
                <TD className="text-caption">
                  {PRODUCT_CATEGORIES.find((c) => c.id === p.category)?.label}
                </TD>
                <TD>{formatVND(p.price)}</TD>
                <TD>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isLow ? 'text-amber-600' : 'text-ink'
                    }`}
                  >
                    {isLow && <AlertTriangle size={14} />}
                    {p.stock}
                  </span>
                </TD>
                <TD>
                  <span
                    className={`inline-flex items-center gap-1 text-caption ${
                      isExpiring ? 'text-amber-600' : 'text-ink-soft'
                    }`}
                  >
                    {isExpiring && <AlertTriangle size={14} />}
                    {formatVNDate(p.expiryDate)}
                  </span>
                </TD>
                <TD>
                  <Badge tone={p.prescription ? 'processing' : 'pending'}>
                    {p.prescription ? 'Kê đơn' : 'OTC'}
                  </Badge>
                </TD>
                <TD>
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowModal(true)}
                      className="p-2 text-ink-soft hover:text-sage transition-colors"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="p-2 text-ink-soft hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </TD>
              </TR>
            );
          })}
        </TBody>
      </Table>

      {showModal && (
        <div
          className="fixed inset-0 bg-ink/40 flex items-center justify-center z-[200] p-8"
          onClick={() => setShowModal(false)}
        >
          <Card
            hoverable={false}
            className="!min-h-0 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div onClick={(e) => e.stopPropagation()}>
              <h3 className="font-serif text-h3-lg text-ink mb-6">Thêm sản phẩm mới</h3>
              <div className="grid grid-cols-2 gap-4">
                <Input id="name" label="Tên thuốc" placeholder="Vd: Paracetamol 500mg" />
                <Input id="sku" label="SKU" placeholder="PARA-500-10V" />
                <Input id="brand" label="Hãng sản xuất" placeholder="Stella" />
                <Select
                  id="cat"
                  label="Danh mục"
                  options={PRODUCT_CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
                />
                <Select
                  id="type"
                  label="Loại thuốc"
                  options={[
                    { value: 'otc', label: 'Không kê đơn' },
                    { value: 'rx', label: 'Cần kê đơn (BR01)' },
                  ]}
                />
                <Input id="price" label="Giá bán (₫)" type="number" placeholder="25000" />
                <Input id="unit" label="Đơn vị" placeholder="hộp 10 vỉ x 10 viên" />
                <Input id="stock" label="Tồn kho ban đầu" type="number" placeholder="200" />
                <Input id="exp" label="HSD" type="date" className="col-span-2" />
                <Textarea id="ing" label="Thành phần" rows={2} className="col-span-2" />
                <Textarea id="usage" label="Công dụng" rows={2} className="col-span-2" />
                <Textarea id="dose" label="Liều dùng" rows={2} className="col-span-2" />
                <Textarea id="side" label="Tác dụng phụ" rows={2} className="col-span-2" />
              </div>
              <div className="flex gap-3 mt-8">
                <Button onClick={() => setShowModal(false)} className="flex-1">
                  Lưu sản phẩm
                </Button>
                <Button variant="ghost" onClick={() => setShowModal(false)} className="flex-1">
                  Hủy
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
