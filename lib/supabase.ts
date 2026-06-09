import { createClient } from '@supabase/supabase-js';

// Types
export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  discount_percent: number;
  type: 'ready-made' | 'material';
  images: string[];
  stock_status: 'in-stock' | 'sold-out';
  created_at: string;
}

export interface Measurements {
  bust?: number;
  waist?: number;
  hips?: number;
  shoulder?: number;
  height?: number;
  unit?: 'inches' | 'cm';
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  order_type: 'ready-made' | 'custom' | 'material' | 'session_booking';
  item_id: string | null;
  measurements: Measurements | null;
  notes: string;
  session_date: string | null;
  status: 'pending' | 'completed';
  created_at: string;
  // Join item info for convenience
  item?: Item | null;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// True if Supabase is properly configured
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ==========================================
// MOCK / LOCAL STORAGE DATA SYSTEM
// ==========================================

const DEFAULT_MOCK_ITEMS: Item[] = [
  {
    id: 'd1',
    name: 'Royal Gold Velvet gown',
    description: 'A luxurious custom-tailored velvet gown with royal gold accents, perfect for evening dinners and ceremonies.',
    price: 350,
    discount_percent: 10,
    type: 'ready-made',
    images: [], // Left blank per request, we render placeholder graphics
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd2',
    name: 'Sleek Ebony Silk Dress',
    description: 'Minimalist solid black silk slip dress featuring a modern silhouette and delicate straps.',
    price: 240,
    discount_percent: 0,
    type: 'ready-made',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd3',
    name: 'Crimson Satin Mermaid Gown',
    description: 'Stunning crimson satin gown with a structured corset and flowy mermaid train.',
    price: 420,
    discount_percent: 15,
    type: 'ready-made',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd4',
    name: 'Emerald Empress Maxi',
    description: 'Rich emerald green long dress with elegant pleats and long lantern sleeves.',
    price: 280,
    discount_percent: 0,
    type: 'ready-made',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd5',
    name: 'Champagne Lace Dress',
    description: 'Intricate champagne lace overlay with premium cotton lining, ideal for cocktails and garden parties.',
    price: 310,
    discount_percent: 5,
    type: 'ready-made',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd6',
    name: 'Ivory Satin Wedding Guest Dress',
    description: 'Tailored ivory white satin dress with a subtle side slit and draping cowl neckline.',
    price: 290,
    discount_percent: 0,
    type: 'ready-made',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date().toISOString(),
  },
  // Fabrics / Materials
  {
    id: 'm1',
    name: 'Premium Brocade Silk Fabric',
    description: 'High-end gold-patterned silk brocade fabric. Sold per yard. Perfect for sewing luxury jackets and structured gowns.',
    price: 45,
    discount_percent: 0,
    type: 'material',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'm2',
    name: 'Soft Italian Crepe - Wine Red',
    description: 'Heavyweight double-crepe fabric with a beautiful drape, ideal for sewing tailored trousers and custom office wear.',
    price: 30,
    discount_percent: 10,
    type: 'material',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'm3',
    name: 'French Chantilly Lace - Black',
    description: 'Exquisite floral eyelash Chantilly lace fabric. Elegant pattern, perfect for overlays and sleeve details.',
    price: 65,
    discount_percent: 0,
    type: 'material',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'm4',
    name: 'Embellished Tulle with Gold Beads',
    description: 'Sheer gold beaded mesh fabric with detailed leaf embroidery, ideal for bridal and couture sewing.',
    price: 85,
    discount_percent: 20,
    type: 'material',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'm5',
    name: 'Pure Heavy Silk Satin - Pearl White',
    description: '100% pure silk satin fabric. Thick, high-shine front with a soft matte back. Unmatched premium feel.',
    price: 75,
    discount_percent: 0,
    type: 'material',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'm6',
    name: 'Floral Chiffon - Midnight Blue',
    description: 'Semi-sheer, lightweight georgette chiffon fabric printed with delicate dusty rose flowers.',
    price: 22,
    discount_percent: 0,
    type: 'material',
    images: [],
    stock_status: 'in-stock',
    created_at: new Date().toISOString(),
  }
];

const DEFAULT_MOCK_ORDERS: Order[] = [
  {
    id: 'o1',
    customer_name: 'Sarah Connor',
    customer_email: 'sarah@example.com',
    customer_phone: '+1 555-0199',
    order_type: 'custom',
    item_id: 'd1',
    measurements: { bust: 34, waist: 26, hips: 36, shoulder: 15, height: 65, unit: 'inches' },
    notes: 'Please make it extra tight around the waist. I would love the sleeves slightly shorter.',
    session_date: null,
    status: 'pending',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'o2',
    customer_name: 'Elena Rostova',
    customer_email: 'elena@example.com',
    customer_phone: '+44 7911 123456',
    order_type: 'session_booking',
    item_id: null,
    measurements: null,
    notes: 'I want to discuss my upcoming wedding guest attire. Planning to bring my own lace references.',
    session_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(), // 2 days from now at 2PM
    status: 'pending',
    created_at: new Date().toISOString(),
  }
];

// Helper to check for client window
const isClient = typeof window !== 'undefined';

// In-Memory state for server-side or if localStorage is blocked
let serverItemsStore: Item[] = [...DEFAULT_MOCK_ITEMS];
let serverOrdersStore: Order[] = [...DEFAULT_MOCK_ORDERS];

const getLocalStorage = (key: string, defaultValue: any) => {
  if (!isClient) return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading localStorage key:', key, error);
    return defaultValue;
  }
};

const setLocalStorage = (key: string, value: any) => {
  if (!isClient) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing localStorage key:', key, error);
  }
};

// ==========================================
// DB ADAPTER EXPORTED API
// ==========================================

export async function fetchItems(): Promise<Item[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase fetchItems error:', error);
      throw error;
    }
    return data || [];
  } else {
    // Return mock data
    if (isClient) {
      const items = getLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS);
      // Synchronize in case storage was empty
      if (!localStorage.getItem('queenzy_items')) {
        setLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS);
      }
      return items;
    }
    return serverItemsStore;
  }
}

export async function fetchItemById(id: string): Promise<Item | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      console.error('Supabase fetchItemById error:', error);
      return null;
    }
    return data;
  } else {
    if (isClient) {
      const items = getLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS) as Item[];
      return items.find(i => i.id === id) || null;
    }
    return serverItemsStore.find(i => i.id === id) || null;
  }
}

export async function createItem(item: Omit<Item, 'id' | 'created_at'>): Promise<Item> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('items')
      .insert([item])
      .select()
      .single();
    
    if (error) {
      console.error('Supabase createItem error:', error);
      throw error;
    }
    return data;
  } else {
    const newItem: Item = {
      ...item,
      id: 'item_' + Math.random().toString(36).substring(2, 11),
      created_at: new Date().toISOString(),
    };
    if (isClient) {
      const current = getLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS);
      const updated = [newItem, ...current];
      setLocalStorage('queenzy_items', updated);
    } else {
      serverItemsStore = [newItem, ...serverItemsStore];
    }
    return newItem;
  }
}

export async function updateItem(id: string, updates: Partial<Item>): Promise<Item> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('items')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Supabase updateItem error:', error);
      throw error;
    }
    return data;
  } else {
    let updatedItem: Item | null = null;
    if (isClient) {
      const current = getLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS) as Item[];
      const updated = current.map(item => {
        if (item.id === id) {
          updatedItem = { ...item, ...updates };
          return updatedItem;
        }
        return item;
      });
      setLocalStorage('queenzy_items', updated);
    } else {
      serverItemsStore = serverItemsStore.map(item => {
        if (item.id === id) {
          updatedItem = { ...item, ...updates };
          return updatedItem;
        }
        return item;
      });
    }
    if (!updatedItem) throw new Error('Item not found');
    return updatedItem;
  }
}

export async function deleteItem(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('items')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Supabase deleteItem error:', error);
      throw error;
    }
    return true;
  } else {
    if (isClient) {
      const current = getLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS) as Item[];
      const filtered = current.filter(item => item.id !== id);
      setLocalStorage('queenzy_items', filtered);
    } else {
      serverItemsStore = serverItemsStore.filter(item => item.id !== id);
    }
    return true;
  }
}

export async function fetchOrders(): Promise<Order[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('*, items(*)')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase fetchOrders error:', error);
      throw error;
    }
    
    // Map items field to item key for TypeScript alignment
    return (data || []).map(order => ({
      ...order,
      item: order.items,
    }));
  } else {
    if (isClient) {
      const orders = getLocalStorage('queenzy_orders', DEFAULT_MOCK_ORDERS) as Order[];
      if (!localStorage.getItem('queenzy_orders')) {
        setLocalStorage('queenzy_orders', DEFAULT_MOCK_ORDERS);
      }
      const items = getLocalStorage('queenzy_items', DEFAULT_MOCK_ITEMS) as Item[];
      // Populate item details
      return orders.map(order => ({
        ...order,
        item: items.find(i => i.id === order.item_id) || null,
      }));
    }
    return serverOrdersStore.map(order => ({
      ...order,
      item: serverItemsStore.find(i => i.id === order.item_id) || null,
    }));
  }
}

export async function createOrder(order: Omit<Order, 'id' | 'created_at' | 'status'>): Promise<Order> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .insert([{
        ...order,
        status: 'pending'
      }])
      .select()
      .single();
    
    if (error) {
      console.error('Supabase createOrder error:', error);
      throw error;
    }
    return data;
  } else {
    const newOrder: Order = {
      ...order,
      id: 'order_' + Math.random().toString(36).substring(2, 11),
      status: 'pending',
      created_at: new Date().toISOString(),
    };
    if (isClient) {
      const current = getLocalStorage('queenzy_orders', DEFAULT_MOCK_ORDERS);
      const updated = [newOrder, ...current];
      setLocalStorage('queenzy_orders', updated);
    } else {
      serverOrdersStore = [newOrder, ...serverOrdersStore];
    }
    return newOrder;
  }
}

export async function updateOrderStatus(id: string, status: 'pending' | 'completed'): Promise<Order> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Supabase updateOrderStatus error:', error);
      throw error;
    }
    return data;
  } else {
    let updatedOrder: Order | null = null;
    if (isClient) {
      const current = getLocalStorage('queenzy_orders', DEFAULT_MOCK_ORDERS) as Order[];
      const updated = current.map(ord => {
        if (ord.id === id) {
          updatedOrder = { ...ord, status };
          return updatedOrder;
        }
        return ord;
      });
      setLocalStorage('queenzy_orders', updated);
    } else {
      serverOrdersStore = serverOrdersStore.map(ord => {
        if (ord.id === id) {
          updatedOrder = { ...ord, status };
          return updatedOrder;
        }
        return ord;
      });
    }
    if (!updatedOrder) throw new Error('Order not found');
    return updatedOrder;
  }
}

export async function deleteOrder(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Supabase deleteOrder error:', error);
      throw error;
    }
    return true;
  } else {
    if (isClient) {
      const current = getLocalStorage('queenzy_orders', DEFAULT_MOCK_ORDERS) as Order[];
      const filtered = current.filter(ord => ord.id !== id);
      setLocalStorage('queenzy_orders', filtered);
    } else {
      serverOrdersStore = serverOrdersStore.filter(ord => ord.id !== id);
    }
    return true;
  }
}
