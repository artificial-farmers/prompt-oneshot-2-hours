import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import RoleSwitcher from './components/shared/RoleSwitcher';

import AuthLayout from './components/layouts/AuthLayout';
import CustomerLayout from './components/layouts/CustomerLayout';
import PharmacistLayout from './components/layouts/PharmacistLayout';
import ManagerLayout from './components/layouts/ManagerLayout';
import AdminLayout from './components/layouts/AdminLayout';

import Login from './pages/shared/Login';
import Register from './pages/shared/Register';
import ForgotPassword from './pages/shared/ForgotPassword';

import Homepage from './pages/customer/Homepage';
import ProductListing from './pages/customer/ProductListing';
import ProductDetail from './pages/customer/ProductDetail';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import PrescriptionUpload from './pages/customer/PrescriptionUpload';
import OrderHistory from './pages/customer/OrderHistory';
import OrderTracking from './pages/customer/OrderTracking';
import ConsultationChat from './pages/customer/ConsultationChat';

import StaffDashboard from './pages/pharmacist/StaffDashboard';
import OrderQueue from './pages/pharmacist/OrderQueue';
import OrderQueueDetail from './pages/pharmacist/OrderQueueDetail';
import PrescriptionReview from './pages/pharmacist/PrescriptionReview';
import NotificationsPanel from './pages/pharmacist/NotificationsPanel';

import ManagerDashboard from './pages/manager/ManagerDashboard';
import ProductManagement from './pages/manager/ProductManagement';
import OrderManagement from './pages/manager/OrderManagement';
import InventoryManagement from './pages/manager/InventoryManagement';
import Reports from './pages/manager/Reports';

import UserManagement from './pages/admin/UserManagement';
import RolesPermissions from './pages/admin/RolesPermissions';
import SystemLogs from './pages/admin/SystemLogs';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/prescription" element={<PrescriptionUpload />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/orders/:id" element={<OrderTracking />} />
          <Route path="/consultation" element={<ConsultationChat />} />
        </Route>

        <Route element={<PharmacistLayout />}>
          <Route path="/staff" element={<StaffDashboard />} />
          <Route path="/staff/orders" element={<OrderQueue />} />
          <Route path="/staff/orders/:id" element={<OrderQueueDetail />} />
          <Route path="/staff/prescriptions" element={<PrescriptionReview />} />
          <Route path="/staff/notifications" element={<NotificationsPanel />} />
        </Route>

        <Route element={<ManagerLayout />}>
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/manager/products" element={<ProductManagement />} />
          <Route path="/manager/orders" element={<OrderManagement />} />
          <Route path="/manager/inventory" element={<InventoryManagement />} />
          <Route path="/manager/reports" element={<Reports />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<UserManagement />} />
          <Route path="/admin/roles" element={<RolesPermissions />} />
          <Route path="/admin/logs" element={<SystemLogs />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <RoleSwitcher />
    </BrowserRouter>
  );
}
