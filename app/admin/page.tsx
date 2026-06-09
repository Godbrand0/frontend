'use client';

import { useState, useEffect } from 'react';
import { 
  fetchItems, 
  createItem, 
  updateItem, 
  deleteItem, 
  fetchOrders, 
  updateOrderStatus, 
  deleteOrder, 
  Item, 
  Order 
} from '@/lib/supabase';
import { 
  Lock, 
  Plus, 
  Edit, 
  Trash2, 
  ShoppingBag, 
  Scissors, 
  Calendar, 
  Ruler, 
  Check, 
  Clock, 
  Tag, 
  ChevronRight,
  LogOut,
  Sparkles,
  HelpCircle,
  X,
  Upload,
  Video
} from 'lucide-react';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);

  // Data Stores
  const [products, setProducts] = useState<Item[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Admin Navigation Tab
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  // Product Modals / Form State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Item | null>(null);
  
  // Product Form Fields
  const [pName, setPName] = useState('');
  const [pType, setPType] = useState<'ready-made' | 'material'>('ready-made');
  const [pPrice, setPPrice] = useState('');
  const [pDiscount, setPDiscount] = useState('0');
  const [pDesc, setPDesc] = useState('');
  const [pStock, setPStock] = useState<'in-stock' | 'sold-out'>('in-stock');
  const [pImages, setPImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Password verify
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default passcode is admin123. Can be overridden in env
    const targetPasscode = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
    if (passcode === targetPasscode) {
      setIsAuthenticated(true);
      setPasscodeError(false);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('queenzy_admin_auth', 'true');
      }
    } else {
      setPasscodeError(true);
    }
  };

  useEffect(() => {
    // Check session storage
    if (typeof window !== 'undefined') {
      const auth = sessionStorage.getItem('queenzy_admin_auth');
      if (auth === 'true') {
        setIsAuthenticated(true);
      }
    }
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [pData, oData] = await Promise.all([fetchItems(), fetchOrders()]);
      setProducts(pData);
      setOrders(oData);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAdminData();
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasscode('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('queenzy_admin_auth');
    }
  };

  // Open Modal for Create
  const openCreateModal = () => {
    setEditingProduct(null);
    setPName('');
    setPType('ready-made');
    setPPrice('');
    setPDiscount('0');
    setPDesc('');
    setPStock('in-stock');
    setPImages([]);
    setNewImageUrl('');
    setShowProductModal(true);
  };

  // Open Modal for Edit
  const openEditModal = (product: Item) => {
    setEditingProduct(product);
    setPName(product.name);
    setPType(product.type);
    setPPrice(product.price.toString());
    setPDiscount(product.discount_percent.toString());
    setPDesc(product.description || '');
    setPStock(product.stock_status);
    setPImages(product.images || []);
    setNewImageUrl('');
    setShowProductModal(true);
  };

  // Save / Update product
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || !pPrice) return;

    const priceNum = parseFloat(pPrice);
    const discountNum = parseInt(pDiscount || '0');

    if (isNaN(priceNum) || priceNum < 0) {
      alert('Price must be a valid positive number');
      return;
    }

    const itemData = {
      name: pName,
      type: pType,
      price: priceNum,
      discount_percent: discountNum,
      description: pDesc,
      stock_status: pStock,
      images: pImages,
    };

    try {
      if (editingProduct) {
        await updateItem(editingProduct.id, itemData);
      } else {
        await createItem(itemData);
      }
      
      // Dispatch refresh events to other pages
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('refresh-products'));
      }
      
      setShowProductModal(false);
      loadAdminData();
    } catch (err) {
      console.error('Failed saving product:', err);
      alert('Error saving product settings');
    }
  };

  // Add image URL to product list
  const addImageUrl = () => {
    if (!newImageUrl) return;
    setPImages([...pImages, newImageUrl]);
    setNewImageUrl('');
  };

  // Remove image URL from product list
  const removeImageUrl = (index: number) => {
    setPImages(pImages.filter((_, i) => i !== index));
  };

  // Handle local image/video file uploading
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
        if (typeof result === 'string') {
          setPImages((prev) => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Delete product
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteItem(id);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('refresh-products'));
      }
      loadAdminData();
    } catch (err) {
      console.error('Delete product error:', err);
      alert('Failed to delete product');
    }
  };

  // Toggle Order status (Pending -> Completed)
  const handleToggleOrderStatus = async (id: string, currentStatus: 'pending' | 'completed') => {
    const nextStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    try {
      await updateOrderStatus(id, nextStatus);
      loadAdminData();
    } catch (err) {
      console.error('Error toggling order status:', err);
      alert('Failed to update order status');
    }
  };

  // Delete order/booking record
  const handleDeleteOrder = async (id: string) => {
    if (!confirm('Are you sure you want to delete this order/booking record?')) return;
    try {
      await deleteOrder(id);
      loadAdminData();
    } catch (err) {
      console.error('Delete order error:', err);
      alert('Failed to delete order record');
    }
  };

  // Format date helper
  const formatDate = (isoString: string | null) => {
    if (!isoString) return 'N/A';
    try {
      return new Date(isoString).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  // Format date only (no time)
  const formatDateOnly = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return isoString;
    }
  };

  // Render Passcode Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-100/30 via-white to-white pointer-events-none" />
        
        <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-sage-300 shadow-2xl relative z-10 text-center flex flex-col gap-6">
          <div className="w-12 h-12 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-700 flex items-center justify-center mx-auto mb-2">
            <Lock className="w-5 h-5 animate-pulse" />
          </div>
          
          <div>
            <h1 className="text-xl font-bold tracking-[0.2em] text-zinc-900">QUEENZY ATELIER</h1>
            <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">Admin Dashboard Access</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 text-left">
              <label htmlFor="admin-passcode" className="text-[10px] uppercase tracking-wider text-zinc-500">Passcode Required</label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-4 py-2.5 bg-sage-50/80 border border-sage-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 text-center tracking-widest font-mono"
              />
              {passcodeError && (
                <p className="text-[10px] text-red-500 mt-1 font-semibold text-center uppercase tracking-wider">
                  Incorrect passcode. Please try again.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 transition-all cursor-pointer"
            >
              Verify Passcode
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-6 md:px-12 text-zinc-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 pb-8 border-b border-sage-300">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900 flex items-center gap-2 justify-center sm:justify-start">
              <span>Atelier Control Panel</span>
              <span className="text-xs px-2.5 py-0.5 rounded bg-zinc-100 border border-zinc-300 text-zinc-700 font-mono uppercase">
                Active Session
              </span>
            </h1>
            <p className="text-xs text-zinc-500 mt-1">Manage dresses, materials, client orders, and session appointments.</p>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-sage-100/60 border border-sage-300 hover:bg-red-50 hover:border-red-200 text-xs font-semibold text-zinc-700 hover:text-red-600 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout Panel
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-4 border-b border-sage-300 mb-8">
          <button
            onClick={() => setActiveTab('products')}
            className={`pb-4 px-2 text-sm uppercase tracking-widest transition-all ${
              activeTab === 'products'
                ? 'text-zinc-900 border-b-2 border-zinc-900 font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            Products Manager ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-4 px-2 text-sm uppercase tracking-widest transition-all ${
              activeTab === 'orders'
                ? 'text-zinc-900 border-b-2 border-zinc-900 font-semibold'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            Orders & Bookings ({orders.length})
          </button>
        </div>

        {/* LOADING INDICATOR */}
        {loading ? (
          <div className="py-20 text-center flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-zinc-900 border-t-transparent animate-spin" />
            <p className="text-xs text-zinc-500 tracking-wider">Syncing Atelier database...</p>
          </div>
        ) : (
          <>
            {/* 1. PRODUCTS TAB */}
            {activeTab === 'products' && (
              <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-bold text-zinc-900 tracking-wide">Fabrics & Ready Gowns</h3>
                  <button
                    onClick={openCreateModal}
                    className="px-4 py-2 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-semibold tracking-widest uppercase transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Product
                  </button>
                </div>

                {products.length === 0 ? (
                  <div className="text-center py-20 bg-sage-100/40 rounded-2xl border border-sage-300">
                    <HelpCircle className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
                    <p className="text-xs text-zinc-500">No products in inventory yet. Click &quot;Add Product&quot; to begin.</p>
                  </div>
                ) : (
                  <div className="glass-panel rounded-2xl overflow-hidden border border-sage-300 overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-sage-100/60 text-zinc-600 uppercase tracking-widest border-b border-sage-300">
                          <th className="py-4 px-6 font-semibold">Product Name</th>
                          <th className="py-4 px-6 font-semibold">Type</th>
                          <th className="py-4 px-6 font-semibold">Price</th>
                          <th className="py-4 px-6 font-semibold">Discount</th>
                          <th className="py-4 px-6 font-semibold">Stock status</th>
                          <th className="py-4 px-6 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sage-200">
                        {products.map((p) => {
                          const hasDisc = p.discount_percent > 0;
                          const finalPrice = hasDisc ? p.price * (1 - p.discount_percent / 100) : p.price;
                          return (
                            <tr key={p.id} className="hover:bg-sage-100/40 transition-colors">
                              <td className="py-4 px-6 font-semibold text-zinc-900">{p.name}</td>
                              <td className="py-4 px-6">
                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                                  p.type === 'ready-made' 
                                    ? 'bg-zinc-900/5 text-zinc-700 border border-zinc-300' 
                                    : 'bg-emerald-950/25 text-emerald-400 border border-emerald-900/25'
                                }`}>
                                  {p.type === 'ready-made' ? 'Ready Gown' : 'Material'}
                                </span>
                              </td>
                              <td className="py-4 px-6 font-semibold font-mono">
                                <span>${finalPrice.toFixed(2)}</span>
                                {hasDisc && (
                                  <span className="text-[10px] text-zinc-500 line-through ml-1.5">${p.price.toFixed(2)}</span>
                                )}
                              </td>
                              <td className="py-4 px-6 font-semibold font-mono text-zinc-700">
                                {p.discount_percent > 0 ? `${p.discount_percent}% OFF` : '-'}
                              </td>
                              <td className="py-4 px-6">
                                <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${
                                  p.stock_status === 'in-stock' ? 'bg-emerald-400' : 'bg-red-400'
                                }`} />
                                <span className="capitalize">{p.stock_status.replace('-', ' ')}</span>
                              </td>
                              <td className="py-4 px-6 text-right flex items-center justify-end gap-2.5">
                                <button
                                  onClick={() => openEditModal(p)}
                                  className="w-8 h-8 rounded-lg bg-sage-100/60 hover:bg-sage-200 border border-sage-300 flex items-center justify-center text-zinc-600 hover:text-zinc-900 transition-all"
                                  title="Edit Info"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(p.id)}
                                  className="w-8 h-8 rounded-lg bg-red-950/20 hover:bg-red-900/30 flex items-center justify-center text-red-400 transition-all"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 2. ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                <h3 className="text-base font-bold text-zinc-900 tracking-wide">Client Requests & Bookings</h3>

                {orders.length === 0 ? (
                  <div className="text-center py-20 bg-sage-100/40 rounded-2xl border border-sage-300">
                    <HelpCircle className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
                    <p className="text-xs text-zinc-500">No order requests or appointments submitted yet.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {orders.map((ord) => (
                      <div 
                        key={ord.id} 
                        className={`glass-panel p-6 rounded-2xl border transition-all ${
                          ord.status === 'completed' 
                            ? 'border-emerald-500/30 opacity-70 bg-emerald-50/40' 
                            : 'border-sage-300 hover:border-sage-400 bg-white/60'
                        }`}
                      >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-sage-200 pb-4 mb-4">
                          {/* Client Detail */}
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-zinc-900 tracking-wide">{ord.customer_name}</h4>
                              <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${
                                ord.status === 'completed' 
                                  ? 'bg-emerald-950/40 border border-emerald-800/30 text-emerald-400' 
                                  : 'bg-zinc-900/5 border border-zinc-300 text-zinc-700'
                              }`}>
                                {ord.status}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 font-mono">
                              Email: <span className="text-zinc-900">{ord.customer_email}</span> | Phone: <span className="text-zinc-900">{ord.customer_phone}</span>
                            </p>
                          </div>

                          {/* Request Type Badge */}
                          <div className="flex items-center gap-2">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold tracking-wider ${
                              ord.order_type === 'session_booking' 
                                ? 'bg-indigo-950/30 text-indigo-300 border border-indigo-900/30' 
                                : ord.order_type === 'custom' 
                                ? 'bg-zinc-900/5 text-zinc-700 border border-zinc-300'
                                : ord.order_type === 'material'
                                ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/20'
                                : 'bg-sage-100 text-zinc-700 border border-sage-300'
                            }`}>
                              {ord.order_type === 'session_booking' && <Calendar className="w-3.5 h-3.5" />}
                              {ord.order_type === 'custom' && <Ruler className="w-3.5 h-3.5" />}
                              {ord.order_type === 'material' && <Scissors className="w-3.5 h-3.5" />}
                              {ord.order_type === 'ready-made' && <ShoppingBag className="w-3.5 h-3.5" />}
                              
                              <span className="capitalize">{ord.order_type.replace('_', ' ')} Request</span>
                            </span>

                            {/* Complete Action Button */}
                            <button
                              onClick={() => handleToggleOrderStatus(ord.id, ord.status)}
                              className={`p-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer flex items-center justify-center ${
                                ord.status === 'completed'
                                  ? 'border-sage-300 bg-sage-100/60 text-zinc-500 hover:text-zinc-900'
                                  : 'border-emerald-500/20 bg-emerald-50/40 text-emerald-600 hover:bg-emerald-500 hover:text-white hover:border-emerald-500'
                              }`}
                              title={ord.status === 'completed' ? 'Re-open' : 'Mark Completed'}
                            >
                              <Check className="w-4 h-4" />
                            </button>

                            {/* Delete Action Button */}
                            <button
                              onClick={() => handleDeleteOrder(ord.id)}
                              className="p-1.5 rounded-lg border border-red-900/20 bg-red-950/20 text-red-400 hover:bg-red-500 hover:text-black hover:border-red-500 transition-all cursor-pointer"
                              title="Delete Entry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Content Detail */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          
                          {/* Item/Target details */}
                          <div className="flex flex-col gap-1 text-xs">
                            <span className="text-[10px] uppercase text-zinc-500 tracking-wider">Item Inquiry / Time</span>
                            
                            {ord.order_type === 'session_booking' ? (
                              <div className="flex items-center gap-2 bg-indigo-950/10 border border-indigo-900/10 p-3 rounded-lg mt-1 text-white">
                                <Clock className="w-4 h-4 text-indigo-400" />
                                <span>Appointment Slot: <strong>{formatDate(ord.session_date)}</strong></span>
                              </div>
                            ) : ord.item ? (
                              <div className="flex items-center gap-3 bg-sage-100/60 p-3 rounded-lg mt-1 text-zinc-900 border border-sage-300">
                                <div className="w-8 h-10 bg-sage-200 flex items-center justify-center text-zinc-900 rounded text-[10px]">
                                  {ord.item.type === 'ready-made' ? <Sparkles className="w-4 h-4" /> : <Scissors className="w-4 h-4" />}
                                </div>
                                <div className="flex flex-col">
                                  <span className="font-semibold line-clamp-1 text-zinc-900">{ord.item.name}</span>
                                  <span className="text-[10px] text-zinc-700 font-mono">${ord.item.price} / each</span>
                                </div>
                              </div>
                            ) : (
                              <p className="text-zinc-400 mt-1 italic">Associated item deleted or not specified.</p>
                            )}

                            <span className="text-[10px] text-zinc-400 mt-2 font-mono">Submitted: {formatDateOnly(ord.created_at)}</span>
                          </div>

                          {/* Sizing measurements or description notes */}
                          <div className="flex flex-col gap-1.5 text-xs">
                            <span className="text-[10px] uppercase text-zinc-500 tracking-wider">Client Notes & Measurements</span>
                            
                            {ord.measurements ? (
                              <div className="bg-sage-100/60 p-3.5 rounded-lg border border-sage-300 grid grid-cols-3 gap-2 mt-1">
                                {Object.entries(ord.measurements).map(([key, val]) => {
                                  if (key === 'unit') return null;
                                  return (
                                    <div key={key} className="flex flex-col bg-sage-200/60 p-1.5 rounded border border-sage-300">
                                      <span className="text-[9px] uppercase text-zinc-500">{key}</span>
                                      <span className="font-mono font-bold text-zinc-900 text-xs">{val} {ord.measurements?.unit || 'in'}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : null}

                            {ord.notes && (
                              <div className="bg-sage-100/60 p-3 rounded-lg border border-sage-300 mt-1">
                                <p className="text-zinc-700 leading-relaxed font-light whitespace-pre-line">{ord.notes}</p>
                              </div>
                            )}
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}

      </div>

      {/* 3. PRODUCT CREATION / EDITING MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setShowProductModal(false)} className="absolute inset-0 bg-black/85 backdrop-blur-md" />
          
          <div className="relative w-full max-w-lg glass-panel rounded-2xl shadow-2xl border border-white/10 z-10 overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-sage-300 flex items-center justify-between sticky top-0 glass-panel z-10">
              <h3 className="text-sm font-bold tracking-wider uppercase text-zinc-900">
                {editingProduct ? 'Edit Product Settings' : 'Create New Product'}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-zinc-500 hover:text-zinc-900 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="p-6 flex flex-col gap-4">
              
              {/* Product Type */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Inventory Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPType('ready-made')}
                    className={`py-2 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all ${
                      pType === 'ready-made' 
                        ? 'bg-zinc-900 text-white border-zinc-900' 
                        : 'border-sage-300 text-zinc-600 hover:border-sage-500 bg-sage-50/60'
                    }`}
                  >
                    Ready Gown
                  </button>
                  <button
                    type="button"
                    onClick={() => setPType('material')}
                    className={`py-2 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all ${
                      pType === 'material' 
                        ? 'bg-zinc-900 text-white border-zinc-900' 
                        : 'border-sage-300 text-zinc-600 hover:border-sage-500 bg-sage-50/60'
                    }`}
                  >
                    Fabric Material
                  </button>
                </div>
              </div>

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="prod-name" className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Product Name *</label>
                <input
                  id="prod-name"
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  placeholder="E.g., Emerald Crepe Mermaid Dress"
                  className="w-full px-4 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:border-zinc-900"
                />
              </div>

              {/* Price & Discount */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prod-price" className="text-[10px] uppercase tracking-wider text-charcoal-400 font-medium">
                    Price ({pType === 'material' ? '$/yard' : '$'}) *
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    step="0.01"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    placeholder="250.00"
                    className="w-full px-4 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prod-discount" className="text-[10px] uppercase tracking-wider text-charcoal-400 font-medium">Discount (%)</label>
                  <input
                    id="prod-discount"
                    type="number"
                    min="0"
                    max="100"
                    value={pDiscount}
                    onChange={(e) => setPDiscount(e.target.value)}
                    placeholder="0"
                    className="w-full px-4 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 font-mono"
                  />
                </div>
              </div>

              {/* Stock status */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-wider text-charcoal-400 font-medium">Availability</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs text-zinc-900 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="stock_status"
                      checked={pStock === 'in-stock'}
                      onChange={() => setPStock('in-stock')}
                      className="accent-zinc-900"
                    />
                    In Stock
                  </label>
                  <label className="flex items-center gap-2 text-xs text-zinc-900 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="stock_status"
                      checked={pStock === 'sold-out'}
                      onChange={() => setPStock('sold-out')}
                      className="accent-zinc-900"
                    />
                    Sold Out
                  </label>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="prod-desc" className="text-[10px] uppercase tracking-wider text-charcoal-400 font-medium">Description</label>
                <textarea
                  id="prod-desc"
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Detail the fabric drape, composition, cut, sewing time, styling notes, etc..."
                  rows={3}
                  className="w-full px-4 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 resize-none"
                />
              </div>

              {/* Media Manager (Images & Videos) */}
              <div className="flex flex-col gap-2.5 border-t border-sage-300 pt-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase tracking-wider text-charcoal-400 font-medium">Product Media (Images & Videos)</label>
                  <span className="text-[9px] text-charcoal-500 uppercase tracking-widest font-mono">Upload files or enter URLs</span>
                </div>

                {/* Local Media File Picker */}
                <div>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="admin-media-picker"
                  />
                  <label
                    htmlFor="admin-media-picker"
                    className="flex flex-col items-center justify-center gap-2 border border-dashed border-sage-400 hover:border-zinc-900 hover:bg-zinc-100/50 p-4 rounded-xl cursor-pointer transition-all text-xs text-zinc-500 hover:text-zinc-900"
                  >
                    <Upload className="w-5 h-5 text-zinc-700" />
                    <span className="font-semibold">Click to select files (Images/Videos)</span>
                    <span className="text-[10px] text-zinc-400">Supports drag-and-drop or batch selection</span>
                  </label>
                </div>

                {/* Divider */}
                <div className="flex items-center my-1 text-[9px] text-zinc-400 uppercase tracking-widest gap-2">
                  <div className="flex-grow h-px bg-sage-300" />
                  <span>or</span>
                  <div className="flex-grow h-px bg-sage-300" />
                </div>

                {/* Add by URL Input */}
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://example.com/media-link.jpg or .mp4"
                    className="flex-grow px-3 py-1.5 bg-sage-50/80 border border-sage-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:border-zinc-900"
                  />
                  <button
                    type="button"
                    onClick={addImageUrl}
                    className="px-3.5 py-1.5 rounded-lg border border-sage-400 bg-sage-100/60 text-xs text-zinc-900 hover:bg-sage-200 active:scale-95 transition-all cursor-pointer font-semibold"
                  >
                    Add URL
                  </button>
                </div>

                {/* Media Preview Grid */}
                {pImages.length > 0 && (
                  <div className="mt-2">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block mb-1.5">Selected Media ({pImages.length})</span>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-[160px] overflow-y-auto p-2 bg-sage-100/60 rounded-xl border border-sage-300">
                      {pImages.map((mediaUrl, i) => {
                        const isVideo = mediaUrl.startsWith('data:video/') || 
                          ['.mp4', '.mov', '.webm', '.ogg', '.avi', '.m4v'].some(ext => mediaUrl.toLowerCase().endsWith(ext)) ||
                          mediaUrl.includes('youtube.com') || mediaUrl.includes('youtu.be');

                        return (
                          <div key={i} className="relative group/thumb aspect-square bg-charcoal-900 rounded-lg overflow-hidden border border-white/5">
                            {isVideo ? (
                              <div className="w-full h-full relative flex items-center justify-center bg-black">
                                <video src={mediaUrl.startsWith('data:') ? mediaUrl : undefined} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                  <Video className="w-4 h-4 text-zinc-700" />
                                </div>
                              </div>
                            ) : (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={mediaUrl}
                                alt={`Media thumbnail ${i}`}
                                className="w-full h-full object-cover"
                              />
                            )}
                            {/* Delete Thumbnail Button */}
                            <button
                              type="button"
                              onClick={() => removeImageUrl(i)}
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center scale-75 opacity-0 group-hover/thumb:opacity-100 transition-all cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Save Button */}
              <button
                type="submit"
                className="mt-2 w-full py-3 rounded-lg bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <Tag className="w-3.5 h-3.5" />
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
