import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./providers/AuthProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Login from "./pages/Login";
import Profile from "./pages/Profile";

import ProtectedRoute from "./routes/ProtectedRoute";
import Unauthorized from "./pages/Unauthorized";

import Overview from "./pages/Overview";
import OverviewMerchant from "./pages/OverviewMerchant";

import MyMerchantProfile from "./pages/MyMerchantProfile";

// Import Category Pages
import CategoryList from "./pages/categories/CategoryList";
import AddCategory from "./pages/categories/AddCategory";
import EditCategory from "./pages/categories/EditCategory";

// Import Product Pages
import ProductList from "./pages/products/ProductList";
import AddProduct from "./pages/products/AddProduct";
import EditProduct from "./pages/products/EditProduct";

// Import Warehouse Pages
import WarehouseList from "./pages/warehouses/WarehouseList";
import AddWarehouse from "./pages/warehouses/AddWarehouse";
import EditWarehouse from "./pages/warehouses/EditWarehouse";

// Import User Pages
import UserList from "./pages/users/UserList";
import AddUser from "./pages/users/AddUser";
import EditUser from "./pages/users/EditUser";

// Import Role Pages
import RoleList from "./pages/roles/RoleList";
import AddRole from "./pages/roles/AddRole";
import EditRole from "./pages/roles/EditRole";

// Import Merchant Pages
import MerchantList from "./pages/merchants/MerchantList";
import AddMerchant from "./pages/merchants/AddMerchant";
import EditMerchant from "./pages/merchants/EditMerchant";

// Import Transaction Pages
import TransactionList from "./pages/transactions/TransactionList";
import AddTransaction from "./pages/transactions/AddTransaction";

// Import Merchant Product Pages
import MerchantProductList from "./pages/merchant_products/MerchantProductList";
import AddAssignProduct from "./pages/merchant_products/AssignProduct";
import EditAssignProduct from "./pages/merchant_products/EditAssignProduct";

import WarehouseProductList from "./pages/warehouse_products/WarehouseProductList";
import AssignWarehouseProduct from "./pages/warehouse_products/AssignProduct";
import EditWarehouseProduct from "./pages/warehouse_products/EditWarehouseProduct";
import AssignUserRoles from "./pages/user_roles/AssignUserRoles";
import TransactionDetails from "./pages/transactions/TransactionDetails";
import TransactionProvider from "./providers/TransactionProvider";
import TransactionSuccess from "./pages/transactions/TransactionSuccess";
import PaymentPage from "./pages/transactions/PaymentPage";

// ✅ Create a QueryClient instance for React Query
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          
          {/* Protected Routes for Manager */}
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/overview" element={<ProtectedRoute roles={['Manager']}><Overview /></ProtectedRoute>} />
          
          {/* Protected Routes for Keeper */}
          <Route path="/overview-merchant" element={<ProtectedRoute roles={['Keeper']}><OverviewMerchant /></ProtectedRoute>} />
          <Route path="/my-merchant" element={<ProtectedRoute roles={['Keeper']}><MyMerchantProfile /></ProtectedRoute>} />
          
          {/* Category Routes */}
          <Route path="/categories" element={<ProtectedRoute roles={['Manager']}><CategoryList /></ProtectedRoute>} />
          <Route path="/categories/add" element={<ProtectedRoute roles={['Manager']}><AddCategory /></ProtectedRoute>} />
          <Route path="/categories/edit/:id" element={<ProtectedRoute roles={['Manager']}><EditCategory /></ProtectedRoute>} />
          
          {/* Product Routes */}
          <Route path="/products" element={<ProtectedRoute roles={['Manager']}><ProductList /></ProtectedRoute>} />
          <Route path="/products/add" element={<ProtectedRoute roles={['Manager']}><AddProduct /></ProtectedRoute>} />
          <Route path="/products/edit/:id" element={<ProtectedRoute roles={['Manager']}><EditProduct /></ProtectedRoute>} />
          
          {/* Warehouse Routes */}
          <Route path="/warehouses" element={<ProtectedRoute roles={['Manager']}><WarehouseList /></ProtectedRoute>} />
          <Route path="/warehouses/add" element={<ProtectedRoute roles={['Manager']}><AddWarehouse /></ProtectedRoute>} />
          <Route path="/warehouses/edit/:id" element={<ProtectedRoute roles={['Manager']}><EditWarehouse /></ProtectedRoute>} />
          
          {/* User Management Routes */}
          <Route path="/users" element={<ProtectedRoute roles={['Manager']}><UserList /></ProtectedRoute>} />
          <Route path="/users/add" element={<ProtectedRoute roles={['Manager']}><AddUser /></ProtectedRoute>} />
          <Route path="/users/edit/:id" element={<ProtectedRoute roles={['Manager']}><EditUser /></ProtectedRoute>} />
          
          {/* Role Management Routes */}
          <Route path="/roles" element={<ProtectedRoute roles={['Manager']}><RoleList /></ProtectedRoute>} />
          <Route path="/roles/add" element={<ProtectedRoute roles={['Manager']}><AddRole /></ProtectedRoute>} />
          <Route path="/roles/edit/:id" element={<ProtectedRoute roles={['Manager']}><EditRole /></ProtectedRoute>} />
          
          <Route path="/users/assign-roles" element={<ProtectedRoute roles={['Manager']}><AssignUserRoles /></ProtectedRoute>} />
          
          {/* Merchant Management Routes */}
          <Route path="/merchants" element={<ProtectedRoute roles={['Manager']}><MerchantList /></ProtectedRoute>} />
          <Route path="/merchants/add" element={<ProtectedRoute roles={['Manager']}><AddMerchant /></ProtectedRoute>} />
          <Route path="/merchants/edit/:id" element={<ProtectedRoute roles={['Manager']}><EditMerchant /></ProtectedRoute>} /> 

          <Route path="/transactions" element={<ProtectedRoute roles={['Keeper']}><TransactionList /></ProtectedRoute>} />
          <Route path="/transactions/add" element={
            <ProtectedRoute roles={['Keeper']}>
              <TransactionProvider> {/* ✅ Wrap only the Add Transaction page */}
                <AddTransaction />
              </TransactionProvider>
            </ProtectedRoute>
          } />
          <Route path="/transactions/details/:id" element={<ProtectedRoute roles={['Keeper']}><TransactionDetails /></ProtectedRoute>} />
          <Route path="/transactions/payment" element={<ProtectedRoute roles={['Keeper']}><PaymentPage /></ProtectedRoute>} />
          <Route path="/transactions/success" element={<ProtectedRoute roles={['Keeper']}><TransactionSuccess /></ProtectedRoute>} />



          {/* Merchant Product Routes (For Managers) */}
          <Route path="/merchant-products/:id" element={<ProtectedRoute roles={['Manager']}><MerchantProductList /></ProtectedRoute>} />
          <Route path="/merchant-products/:id/assign" element={<ProtectedRoute roles={['Manager']}><AddAssignProduct /></ProtectedRoute>} />

          {/* ✅ Updated Route for Editing Assigned Warehouse Product */}
          <Route path="/merchant-products/:merchantId/edit-assign/:productId" 
            element={<ProtectedRoute roles={['Manager']}><EditAssignProduct /></ProtectedRoute>} />

          {/* warehouse Product Routes (For Managers) */}
          <Route path="/warehouse-products/:id" element={<ProtectedRoute roles={['Manager']}><WarehouseProductList /></ProtectedRoute>} />
          <Route path="/warehouse-products/:id/assign" element={<ProtectedRoute roles={['Manager']}><AssignWarehouseProduct /></ProtectedRoute>} />

          {/* ✅ Updated Route for Editing Assigned Warehouse Product */}
          <Route path="/warehouse-products/:warehouseId/edit-assign/:productId" 
            element={<ProtectedRoute roles={['Manager']}><EditWarehouseProduct /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
