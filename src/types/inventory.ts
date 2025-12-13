
export interface CreateInventoryDTO {
  product_id?: string | null;
  batch_id?: string | null;
  unit_price?: string | null;
  product_category?: string | null;
  quantity?: string | null;
  price_type?: string | null;
  stock_value?: string | null;
  stock_status?: string | null;
  notes?: string | null;
  manufacture_date?: Date | null;
  expiry_date?: Date | null;
  Category?: Array<InventoryCategory> | null;
}

export interface InventoryCategory {
  inventory_id?: string | null;
  lead_type?: string | null;
  base_price?: string | null;
  special_price?: string | null;
  difference?: string | null;
}