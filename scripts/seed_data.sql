-- إدراج بيانات تجريبية لنظام تراست للتصدير

-- إدراج المستخدمين
INSERT INTO users (name, email, phone, position, department, permissions) VALUES
('أحمد محمد الإدريسي', 'admin@trust-export.com', '+966501234567', 'مدير عام', 'الإدارة العليا', '{"all": true}'),
('سارة علي الأحمد', 'sara@trust-export.com', '+966502345678', 'مدير المبيعات', 'المبيعات', '{"sales": true, "customers": true}'),
('محمد خالد العتيبي', 'mohammed@trust-export.com', '+966503456789', 'محاسب رئيسي', 'المحاسبة', '{"accounts": true, "reports": true}'),
('فاطمة أحمد الزهراني', 'fatima@trust-export.com', '+966504567890', 'مدير المشتريات', 'المشتريات', '{"purchases": true, "suppliers": true}'),
('عبدالله سعد القحطاني', 'abdullah@trust-export.com', '+966505678901', 'مدير المخازن', 'المخازن', '{"warehouses": true, "inventory": true}');

-- إدراج العملاء
INSERT INTO customers (name, phone, email, country, city, address, business_type, total_invoices, paid_amount, remaining_amount, invoice_count, payment_type, last_transaction) VALUES
('أحمد محمد الأحمد', '+966501234567', 'ahmed@example.com', 'السعودية', 'الرياض', 'حي الملك فهد، شارع الأمير محمد بن عبدالعزيز', 'تجارة التجزئة', 125000, 100000, 25000, 15, 'credit', '2024-01-15'),
('شركة الخليج للتجارة', '+971501234567', 'gulf@trading.com', 'الإمارات', 'دبي', 'منطقة جبل علي الحرة', 'استيراد وتصدير', 250000, 250000, 0, 8, 'cash', '2024-01-20'),
('متجر الفواكه الطازجة', '+966512345678', 'fresh@fruits.com', 'السعودية', 'جدة', 'حي الروضة، شارع التحلية', 'تجارة التجزئة', 85000, 70000, 15000, 12, 'credit', '2024-01-18'),
('شركة النور للاستيراد', '+965501234567', 'noor@import.com', 'الكويت', 'الكويت', 'منطقة الشويخ الصناعية', 'استيراد وتوزيع', 95000, 85000, 10000, 6, 'credit', '2024-01-22'),
('مؤسسة الأمل التجارية', '+974501234567', 'amal@trading.com', 'قطر', 'الدوحة', 'المنطقة الصناعية', 'تجارة الجملة', 75000, 75000, 0, 9, 'cash', '2024-01-25');

-- إدراج الموردين
INSERT INTO suppliers (name, supplier_type, phone, email, address, tax_number, commercial_record, total_supplies, paid_amount, remaining_amount, payment_type, discounts, bonuses) VALUES
('مزارع الخير للمنتجات الزراعية', 'منتجات زراعية', '+966501234567', 'alkheir@farms.com', 'منطقة القصيم، بريدة', '300123456789003', '1010123456', 450000, 400000, 50000, 'credit', 15000, 5000),
('شركة النخيل للتمور', 'تمور ومنتجات النخيل', '+966502345678', 'dates@nakheel.com', 'المدينة المنورة، العلا', '300234567890003', '1010234567', 320000, 320000, 0, 'cash', 8000, 12000),
('مزارع الأندلس للحمضيات', 'حمضيات وفواكه', '+966503456789', 'andalus@citrus.com', 'منطقة عسير، أبها', '300345678901003', '1010345678', 280000, 250000, 30000, 'credit', 12000, 8000),
('شركة الجوف للمكسرات', 'مكسرات وحبوب', '+966504567890', 'jouf@nuts.com', 'منطقة الجوف، سكاكا', '300456789012003', '1010456789', 180000, 180000, 0, 'cash', 5000, 15000);

-- إدراج المنتجات
INSERT INTO products (name, type, season, supplier_id, harvest_date, status, quantity_received, quantity_sold, quantity_damaged, unit, alert_level, current_stock, price_per_unit) VALUES
('تمر المجهول', 'تمور', 'شتوي', (SELECT id FROM suppliers WHERE name = 'شركة النخيل للتمور'), '2024-01-15', 'ready', 5000, 3200, 100, 'كيلو', 500, 1700, 45),
('برتقال أبو صرة', 'حمضيات', 'شتوي', (SELECT id FROM suppliers WHERE name = 'مزارع الأندلس للحمضيات'), '2024-01-20', 'ready', 8000, 6500, 200, 'كيلو', 1000, 1300, 8),
('لوز كاليفورنيا', 'مكسرات', 'صيفي', (SELECT id FROM suppliers WHERE name = 'شركة الجوف للمكسرات'), '2023-12-10', 'processing', 2000, 1500, 50, 'كيلو', 200, 450, 85),
('تمر السكري', 'تمور', 'شتوي', (SELECT id FROM suppliers WHERE name = 'شركة النخيل للتمور'), '2024-01-10', 'ready', 3500, 2800, 80, 'كيلو', 300, 620, 40),
('جوز عين الجمل', 'مكسرات', 'خريفي', (SELECT id FROM suppliers WHERE name = 'شركة الجوف للمكسرات'), '2023-11-15', 'ready', 1200, 900, 30, 'كيلو', 150, 270, 80);

-- إدراج المبيعات
INSERT INTO sales (invoice_number, customer_id, product_id, quantity, unit_price, total_amount, tax, discount, net_amount, sale_date, employee_id, payment_method, status) VALUES
('INV-2024-001', (SELECT id FROM customers WHERE name = 'أحمد محمد الأحمد'), (SELECT id FROM products WHERE name = 'تمر المجهول'), 500, 45, 22500, 3375, 1000, 24875, '2024-01-25', (SELECT id FROM users WHERE name = 'سارة علي الأحمد'), 'credit', 'completed'),
('INV-2024-002', (SELECT id FROM customers WHERE name = 'شركة الخليج للتجارة'), (SELECT id FROM products WHERE name = 'برتقال أبو صرة'), 1000, 8, 8000, 1200, 200, 9000, '2024-01-26', (SELECT id FROM users WHERE name = 'سارة علي الأحمد'), 'bank_transfer', 'completed'),
('INV-2024-003', (SELECT id FROM customers WHERE name = 'متجر الفواكه الطازجة'), (SELECT id FROM products WHERE name = 'لوز كاليفورنيا'), 200, 85, 17000, 2550, 500, 19050, '2024-01-27', (SELECT id FROM users WHERE name = 'سارة علي الأحمد'), 'cash', 'pending');

-- إدراج المشتريات
INSERT INTO purchases (supplier_id, product_id, quantity, unit_price, total_amount, discount, additional_costs, purchase_date, status) VALUES
((SELECT id FROM suppliers WHERE name = 'شركة النخيل للتمور'), (SELECT id FROM products WHERE name = 'تمر المجهول'), 5000, 35, 175000, 5000, 2000, '2024-01-10', 'completed'),
((SELECT id FROM suppliers WHERE name = 'مزارع الأندلس للحمضيات'), (SELECT id FROM products WHERE name = 'برتقال أبو صرة'), 8000, 5, 40000, 1000, 500, '2024-01-15', 'completed'),
((SELECT id FROM suppliers WHERE name = 'شركة الجوف للمكسرات'), (SELECT id FROM products WHERE name = 'لوز كاليفورنيا'), 2000, 65, 130000, 3000, 1500, '2023-12-05', 'completed');

-- إدراج المخازن
INSERT INTO warehouses (name, location, capacity, current_stock, manager_id) VALUES
('المخزن الرئيسي', 'الرياض - المنطقة الصناعية الثانية', 10000, 7500, (SELECT id FROM users WHERE name = 'عبدالله سعد القحطاني')),
('مخزن جدة', 'جدة - المنطقة الصناعية', 5000, 3200, (SELECT id FROM users WHERE name = 'عبدالله سعد القحطاني')),
('مخزن الدمام', 'الدمام - المنطقة الصناعية الثانية', 3000, 1800, (SELECT id FROM users WHERE name = 'عبدالله سعد القحطاني'));

-- إدراج الحسابات العامة
INSERT INTO accounts (account_name, account_type, account_number, balance, currency) VALUES
('حساب المبيعات', 'إيرادات', 'ACC-001', 1040000, 'SAR'),
('حساب المشتريات', 'مصروفات', 'ACC-002', -345000, 'SAR'),
('حساب الشحن', 'مصروفات', 'ACC-003', -85000, 'SAR'),
('حساب الضرائب', 'التزامات', 'ACC-004', -156000, 'SAR'),
('حساب الخزينة', 'أصول', 'ACC-005', 454000, 'SAR');

-- إدراج البنوك
INSERT INTO banks (bank_name, account_number, account_type, currency, branch, current_balance) VALUES
('البنك الأهلي السعودي', '123456789012', 'حساب جاري', 'SAR', 'فرع الرياض الرئيسي', 250000),
('بنك الرياض', '234567890123', 'حساب جاري', 'SAR', 'فرع الملك فهد', 180000),
('البنك السعودي للاستثمار', '345678901234', 'حساب توفير', 'SAR', 'فرع العليا', 95000),
('بنك الإمارات دبي الوطني', '456789012345', 'حساب جاري', 'AED', 'فرع دبي', 75000);

-- إدراج النثريات والمصروفات
INSERT INTO expenses (expense_type, amount, description, expense_date, employee_id, beneficiary, is_recurring) VALUES
('مصروفات إدارية', 5000, 'مصروفات مكتبية وقرطاسية', '2024-01-20', (SELECT id FROM users WHERE name = 'أحمد محمد الإدريسي'), 'مكتبة الرياض', false),
('وقود ومواصلات', 3500, 'وقود سيارات التوصيل', '2024-01-22', (SELECT id FROM users WHERE name = 'عبدالله سعد القحطاني'), 'محطة الوقود', true),
('صيانة وإصلاحات', 8000, 'صيانة معدات المخزن', '2024-01-25', (SELECT id FROM users WHERE name = 'عبدالله سعد القحطاني'), 'ورشة الصيانة', false),
('اتصالات وإنترنت', 2500, 'فواتير الاتصالات الشهرية', '2024-01-01', (SELECT id FROM users WHERE name = 'أحمد محمد الإدريسي'), 'شركة الاتصالات', true);
