-- تحسين قاعدة البيانات لدعم العملات المتعددة والحسابات المترابطة

-- إضافة جدول أسعار الصرف
CREATE TABLE exchange_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    from_currency VARCHAR(10) NOT NULL,
    to_currency VARCHAR(10) NOT NULL,
    rate DECIMAL(10,6) NOT NULL,
    effective_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(from_currency, to_currency, effective_date)
);

-- إضافة جدول الحسابات متعددة العملات للعملاء والموردين
CREATE TABLE multi_currency_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(20) NOT NULL CHECK (entity_type IN ('customer', 'supplier')),
    entity_id UUID NOT NULL,
    currency VARCHAR(10) NOT NULL,
    balance DECIMAL(15,2) DEFAULT 0,
    credit_limit DECIMAL(15,2) DEFAULT 0,
    exchange_rate DECIMAL(10,6) DEFAULT 1,
    last_transaction_date DATE,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'frozen')),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(entity_type, entity_id, currency)
);

-- إضافة جدول معاملات العملات المتعددة
CREATE TABLE multi_currency_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id UUID REFERENCES multi_currency_accounts(id),
    transaction_type VARCHAR(20) NOT NULL CHECK (transaction_type IN ('debit', 'credit', 'exchange', 'transfer')),
    amount DECIMAL(15,2) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    exchange_rate DECIMAL(10,6),
    converted_amount DECIMAL(15,2),
    converted_currency VARCHAR(10),
    description TEXT NOT NULL,
    reference_number VARCHAR(100),
    transaction_date DATE NOT NULL,
    balance_after DECIMAL(15,2) NOT NULL,
    related_transaction_id UUID,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- إضافة جدول ربط الحسابات (Account Linking)
CREATE TABLE account_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_account_type VARCHAR(50) NOT NULL,
    source_account_id UUID NOT NULL,
    target_account_type VARCHAR(50) NOT NULL,
    target_account_id UUID NOT NULL,
    link_type VARCHAR(50) NOT NULL, -- 'customer_supplier', 'parent_child', 'consolidation'
    link_description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- تحديث جدول العملاء لدعم العملات المتعددة
ALTER TABLE customers ADD COLUMN IF NOT EXISTS primary_currency VARCHAR(10) DEFAULT 'SAR';
ALTER TABLE customers ADD COLUMN IF NOT EXISTS secondary_currency VARCHAR(10);
ALTER TABLE customers ADD COLUMN IF NOT EXISTS exchange_rate_preference VARCHAR(20) DEFAULT 'current'; -- 'current', 'fixed', 'floating'

-- تحديث جدول الموردين لدعم العملات المتعددة
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS primary_currency VARCHAR(10) DEFAULT 'SAR';
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS secondary_currency VARCHAR(10);
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS exchange_rate_preference VARCHAR(20) DEFAULT 'current';

-- تحديث جدول المنتجات لدعم العملات المتعددة
ALTER TABLE products ADD COLUMN IF NOT EXISTS cost_currency VARCHAR(10) DEFAULT 'SAR';
ALTER TABLE products ADD COLUMN IF NOT EXISTS selling_currency VARCHAR(10) DEFAULT 'SAR';
ALTER TABLE products ADD COLUMN IF NOT EXISTS profit_margin DECIMAL(5,2) DEFAULT 0;

-- إضافة جدول تسعير المنتجات بعملات متعددة
CREATE TABLE product_pricing (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    currency VARCHAR(10) NOT NULL,
    cost_price DECIMAL(10,2) NOT NULL,
    selling_price DECIMAL(10,2) NOT NULL,
    profit_margin DECIMAL(5,2) GENERATED ALWAYS AS (
        CASE 
            WHEN selling_price > 0 THEN ((selling_price - cost_price) / selling_price) * 100
            ELSE 0
        END
    ) STORED,
    effective_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(product_id, currency, effective_date)
);

-- إضافة جدول المخازن المحسن
ALTER TABLE warehouses ADD COLUMN IF NOT EXISTS temperature DECIMAL(5,2);
ALTER TABLE warehouses ADD COLUMN IF NOT EXISTS humidity DECIMAL(5,2);
ALTER TABLE warehouses ADD COLUMN IF NOT EXISTS security_level VARCHAR(20) DEFAULT 'medium';
ALTER TABLE warehouses ADD COLUMN IF NOT EXISTS storage_types JSONB DEFAULT '[]';
ALTER TABLE warehouses ADD COLUMN IF NOT EXISTS facilities JSONB DEFAULT '[]';
ALTER TABLE warehouses ADD COLUMN IF NOT EXISTS operating_hours VARCHAR(100);

-- إضافة جدول حركات المخزون المحسن
CREATE TABLE stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    warehouse_id UUID REFERENCES warehouses(id),
    movement_type VARCHAR(20) NOT NULL CHECK (movement_type IN ('in', 'out', 'adjustment', 'damage', 'return', 'transfer')),
    quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    reason TEXT NOT NULL,
    reference_number VARCHAR(100),
    movement_date DATE NOT NULL,
    cost_per_unit DECIMAL(10,2),
    total_cost DECIMAL(15,2),
    currency VARCHAR(10) DEFAULT 'SAR',
    from_warehouse_id UUID REFERENCES warehouses(id), -- للتحويلات بين المخازن
    to_warehouse_id UUID REFERENCES warehouses(id),   -- للتحويلات بين المخازن
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- إضافة جدول التقارير المالية الموحدة
CREATE TABLE consolidated_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_type VARCHAR(50) NOT NULL, -- 'balance_sheet', 'income_statement', 'cash_flow'
    report_period VARCHAR(20) NOT NULL, -- 'monthly', 'quarterly', 'yearly'
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    base_currency VARCHAR(10) DEFAULT 'SAR',
    report_data JSONB NOT NULL,
    generated_by UUID REFERENCES users(id),
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- إدراج أسعار الصرف الأساسية
INSERT INTO exchange_rates (from_currency, to_currency, rate, effective_date) VALUES
('USD', 'SAR', 3.75, CURRENT_DATE),
('SAR', 'USD', 0.2667, CURRENT_DATE),
('EGP', 'SAR', 0.12, CURRENT_DATE),
('SAR', 'EGP', 8.33, CURRENT_DATE),
('EUR', 'SAR', 4.10, CURRENT_DATE),
('SAR', 'EUR', 0.2439, CURRENT_DATE),
('AED', 'SAR', 1.02, CURRENT_DATE),
('SAR', 'AED', 0.98, CURRENT_DATE);

-- إنشاء الفهارس لتحسين الأداء
CREATE INDEX idx_multi_currency_accounts_entity ON multi_currency_accounts(entity_type, entity_id);
CREATE INDEX idx_multi_currency_accounts_currency ON multi_currency_accounts(currency);
CREATE INDEX idx_multi_currency_transactions_account ON multi_currency_transactions(account_id);
CREATE INDEX idx_multi_currency_transactions_date ON multi_currency_transactions(transaction_date);
CREATE INDEX idx_exchange_rates_currencies ON exchange_rates(from_currency, to_currency);
CREATE INDEX idx_exchange_rates_date ON exchange_rates(effective_date);
CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX idx_stock_movements_warehouse ON stock_movements(warehouse_id);
CREATE INDEX idx_stock_movements_date ON stock_movements(movement_date);
CREATE INDEX idx_product_pricing_product ON product_pricing(product_id);
CREATE INDEX idx_product_pricing_currency ON product_pricing(currency);
CREATE INDEX idx_account_links_source ON account_links(source_account_type, source_account_id);
CREATE INDEX idx_account_links_target ON account_links(target_account_type, target_account_id);

-- إنشاء دوال مساعدة لتحويل العملات
CREATE OR REPLACE FUNCTION convert_currency(
    amount DECIMAL(15,2),
    from_curr VARCHAR(10),
    to_curr VARCHAR(10),
    conversion_date DATE DEFAULT CURRENT_DATE
) RETURNS DECIMAL(15,2) AS $$
DECLARE
    rate DECIMAL(10,6);
BEGIN
    IF from_curr = to_curr THEN
        RETURN amount;
    END IF;
    
    SELECT er.rate INTO rate
    FROM exchange_rates er
    WHERE er.from_currency = from_curr 
    AND er.to_currency = to_curr
    AND er.effective_date <= conversion_date
    ORDER BY er.effective_date DESC
    LIMIT 1;
    
    IF rate IS NULL THEN
        RAISE EXCEPTION 'Exchange rate not found for % to % on %', from_curr, to_curr, conversion_date;
    END IF;
    
    RETURN amount * rate;
END;
$$ LANGUAGE plpgsql;

-- إنشاء دالة لحساب الرصيد الموحد بعملة واحدة
CREATE OR REPLACE FUNCTION get_consolidated_balance(
    entity_type_param VARCHAR(20),
    entity_id_param UUID,
    target_currency VARCHAR(10) DEFAULT 'SAR'
) RETURNS DECIMAL(15,2) AS $$
DECLARE
    total_balance DECIMAL(15,2) := 0;
    account_record RECORD;
BEGIN
    FOR account_record IN 
        SELECT currency, balance 
        FROM multi_currency_accounts 
        WHERE entity_type = entity_type_param 
        AND entity_id = entity_id_param 
        AND status = 'active'
    LOOP
        total_balance := total_balance + convert_currency(
            account_record.balance, 
            account_record.currency, 
            target_currency
        );
    END LOOP;
    
    RETURN total_balance;
END;
$$ LANGUAGE plpgsql;

-- إنشاء مشاهدات (Views) للتقارير السريعة
CREATE OR REPLACE VIEW customer_balances_consolidated AS
SELECT 
    c.id,
    c.name,
    c.country,
    c.primary_currency,
    get_consolidated_balance('customer', c.id, 'SAR') as balance_sar,
    get_consolidated_balance('customer', c.id, 'USD') as balance_usd,
    get_consolidated_balance('customer', c.id, 'EGP') as balance_egp,
    COUNT(mca.id) as currency_accounts_count
FROM customers c
LEFT JOIN multi_currency_accounts mca ON mca.entity_type = 'customer' AND mca.entity_id = c.id
GROUP BY c.id, c.name, c.country, c.primary_currency;

CREATE OR REPLACE VIEW supplier_balances_consolidated AS
SELECT 
    s.id,
    s.name,
    s.supplier_type,
    s.primary_currency,
    get_consolidated_balance('supplier', s.id, 'SAR') as balance_sar,
    get_consolidated_balance('supplier', s.id, 'USD') as balance_usd,
    get_consolidated_balance('supplier', s.id, 'EGP') as balance_egp,
    COUNT(mca.id) as currency_accounts_count
FROM suppliers s
LEFT JOIN multi_currency_accounts mca ON mca.entity_type = 'supplier' AND mca.entity_id = s.id
GROUP BY s.id, s.name, s.supplier_type, s.primary_currency;

-- إنشاء مشهد للمخزون الموحد
CREATE OR REPLACE VIEW inventory_consolidated AS
SELECT 
    p.id as product_id,
    p.name as product_name,
    p.type as product_type,
    w.id as warehouse_id,
    w.name as warehouse_name,
    wi.quantity,
    wi.unit,
    wi.value,
    wi.currency,
    convert_currency(wi.value, wi.currency, 'SAR') as value_sar,
    wi.damaged_quantity,
    wi.lost_quantity,
    wi.packaging_type,
    wi.storage_condition
FROM warehouse_inventory wi
JOIN products p ON p.id = wi.product_id
JOIN warehouses w ON w.id = wi.warehouse_id
WHERE wi.quantity > 0;
