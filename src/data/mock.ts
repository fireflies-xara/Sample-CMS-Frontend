// ─── COMPANIES ──────────────────────────────────────────────────────────────
export const companies = [
  { uuid: 'COM-001', name: 'Retail Corp', email: 'info@retailcorp.com', phone: '+1-555-0100', status: 'ACTIVE', locations: 4, screens: 12, devices: 10, created: '2025-01-15' },
  { uuid: 'COM-002', name: 'FoodChain Ltd', email: 'ops@foodchain.com', phone: '+1-555-0200', status: 'ACTIVE', locations: 6, screens: 18, devices: 16, created: '2025-02-20' },
  { uuid: 'COM-003', name: 'TechMart Inc', email: 'admin@techmart.io', phone: '+1-555-0300', status: 'ACTIVE', locations: 3, screens: 8, devices: 7, created: '2025-03-05' },
  { uuid: 'COM-004', name: 'Fashion Hub', email: 'contact@fashionhub.com', phone: '+1-555-0400', status: 'INACTIVE', locations: 2, screens: 5, devices: 4, created: '2025-04-10' },
  { uuid: 'COM-005', name: 'AutoZone Group', email: 'info@autozone.net', phone: '+1-555-0500', status: 'SUSPENDED', locations: 1, screens: 3, devices: 2, created: '2025-05-01' },
]

// ─── LOCATIONS ──────────────────────────────────────────────────────────────
export const locations = [
  { uuid: 'LOC-001', company_uuid: 'COM-001', name: 'Downtown Store', phone: '+1-555-1001', address: '123 Main St', city: 'New York', state: 'NY', country: 'USA', pincode: '10001', status: 'ACTIVE' },
  { uuid: 'LOC-002', company_uuid: 'COM-001', name: 'Mall Kiosk', phone: '+1-555-1002', address: '456 Broadway', city: 'New York', state: 'NY', country: 'USA', pincode: '10013', status: 'ACTIVE' },
  { uuid: 'LOC-003', company_uuid: 'COM-001', name: 'Airport Terminal', phone: '+1-555-1003', address: '1 JFK Blvd', city: 'Queens', state: 'NY', country: 'USA', pincode: '11430', status: 'ACTIVE' },
  { uuid: 'LOC-004', company_uuid: 'COM-002', name: 'Central Kitchen HQ', phone: '+1-555-2001', address: '789 Food Ave', city: 'Chicago', state: 'IL', country: 'USA', pincode: '60601', status: 'ACTIVE' },
  { uuid: 'LOC-005', company_uuid: 'COM-002', name: 'West Branch', phone: '+1-555-2002', address: '101 West St', city: 'Los Angeles', state: 'CA', country: 'USA', pincode: '90001', status: 'ACTIVE' },
  { uuid: 'LOC-006', company_uuid: 'COM-003', name: 'Tech Hub', phone: '+1-555-3001', address: '200 Silicon Way', city: 'San Francisco', state: 'CA', country: 'USA', pincode: '94105', status: 'ACTIVE' },
]

// ─── BRANCHES ───────────────────────────────────────────────────────────────
export const branches = [
  { uuid: 'FCT-A1B2C3D4', location_uuid: 'LOC-001', company_uuid: 'COM-001', location_name: 'Downtown Store', status: 'ACTIVE', installation_status: 'COMPLETE', screens: 3, last_seen: '2026-06-13T09:15:00Z' },
  { uuid: 'FCT-E5F6G7H8', location_uuid: 'LOC-002', company_uuid: 'COM-001', location_name: 'Mall Kiosk', status: 'ACTIVE', installation_status: 'COMPLETE', screens: 2, last_seen: '2026-06-13T08:45:00Z' },
  { uuid: 'FCT-I9J0K1L2', location_uuid: 'LOC-003', company_uuid: 'COM-001', location_name: 'Airport Terminal', status: 'ACTIVE', installation_status: 'IN_PROGRESS', screens: 4, last_seen: '2026-06-12T22:00:00Z' },
  { uuid: 'FCT-M3N4O5P6', location_uuid: 'LOC-004', company_uuid: 'COM-002', location_name: 'Central Kitchen HQ', status: 'ACTIVE', installation_status: 'COMPLETE', screens: 5, last_seen: '2026-06-13T10:00:00Z' },
  { uuid: 'FCT-Q7R8S9T0', location_uuid: 'LOC-005', company_uuid: 'COM-002', location_name: 'West Branch', status: 'ACTIVE', installation_status: 'PENDING', screens: 0, last_seen: null },
  { uuid: 'FCT-U1V2W3X4', location_uuid: 'LOC-006', company_uuid: 'COM-003', location_name: 'Tech Hub', status: 'ACTIVE', installation_status: 'COMPLETE', screens: 3, last_seen: '2026-06-13T07:30:00Z' },
]

// ─── SCREENS ─────────────────────────────────────────────────────────────────
export const screens = [
  { uuid: 'SCR-001', branch_uuid: 'FCT-A1B2C3D4', branch_name: 'Downtown Store', name: 'Entrance Display', type: 'INDOOR', orientation: 'LANDSCAPE', resolution: '1920x1080', status: 'ACTIVE', device_uuid: 'DEV-001', active_campaign: 'Summer Sale 2026' },
  { uuid: 'SCR-002', branch_uuid: 'FCT-A1B2C3D4', branch_name: 'Downtown Store', name: 'Checkout Screen', type: 'INDOOR', orientation: 'PORTRAIT', resolution: '1080x1920', status: 'ACTIVE', device_uuid: 'DEV-002', active_campaign: 'Loyalty Program' },
  { uuid: 'SCR-003', branch_uuid: 'FCT-A1B2C3D4', branch_name: 'Downtown Store', name: 'Window Display', type: 'WINDOW', orientation: 'LANDSCAPE', resolution: '3840x2160', status: 'MAINTENANCE', device_uuid: null, active_campaign: null },
  { uuid: 'SCR-004', branch_uuid: 'FCT-E5F6G7H8', branch_name: 'Mall Kiosk', name: 'Kiosk Main', type: 'KIOSK', orientation: 'PORTRAIT', resolution: '1080x1920', status: 'ACTIVE', device_uuid: 'DEV-003', active_campaign: 'Summer Sale 2026' },
  { uuid: 'SCR-005', branch_uuid: 'FCT-E5F6G7H8', branch_name: 'Mall Kiosk', name: 'Kiosk Promo', type: 'KIOSK', orientation: 'LANDSCAPE', resolution: '1920x1080', status: 'ACTIVE', device_uuid: 'DEV-004', active_campaign: null },
  { uuid: 'SCR-006', branch_uuid: 'FCT-I9J0K1L2', branch_name: 'Airport Terminal', name: 'Gate A Screen', type: 'OUTDOOR', orientation: 'LANDSCAPE', resolution: '1920x1080', status: 'ACTIVE', device_uuid: 'DEV-005', active_campaign: 'Brand Awareness Q2' },
  { uuid: 'SCR-007', branch_uuid: 'FCT-I9J0K1L2', branch_name: 'Airport Terminal', name: 'Gate B Screen', type: 'OUTDOOR', orientation: 'LANDSCAPE', resolution: '1920x1080', status: 'ACTIVE', device_uuid: null, active_campaign: null },
  { uuid: 'SCR-008', branch_uuid: 'FCT-M3N4O5P6', branch_name: 'Central Kitchen HQ', name: 'Menu Board 1', type: 'INDOOR', orientation: 'LANDSCAPE', resolution: '1920x1080', status: 'ACTIVE', device_uuid: 'DEV-006', active_campaign: 'Daily Specials' },
  { uuid: 'SCR-009', branch_uuid: 'FCT-M3N4O5P6', branch_name: 'Central Kitchen HQ', name: 'Menu Board 2', type: 'INDOOR', orientation: 'LANDSCAPE', resolution: '1920x1080', status: 'ACTIVE', device_uuid: 'DEV-007', active_campaign: 'Daily Specials' },
  { uuid: 'SCR-010', branch_uuid: 'FCT-U1V2W3X4', branch_name: 'Tech Hub', name: 'Product Showcase', type: 'INDOOR', orientation: 'PORTRAIT', resolution: '1080x1920', status: 'ACTIVE', device_uuid: 'DEV-008', active_campaign: 'New Arrivals' },
]

// ─── DEVICES ─────────────────────────────────────────────────────────────────
export const devices = [
  { uuid: 'DEV-001', company_uuid: 'COM-001', screen_uuid: 'SCR-001', screen_name: 'Entrance Display', hostname: 'XARA-NYC-001', mac_address: 'f4:c8:8a:6d:24:3b', machine_uuid: '706C1CF5-275A-0440-BBEC-57C0BB5B9AA8', camera_serial: '12345678', registration_status: 'ACTIVE', last_seen: '2026-06-13T10:02:00Z' },
  { uuid: 'DEV-002', company_uuid: 'COM-001', screen_uuid: 'SCR-002', screen_name: 'Checkout Screen', hostname: 'XARA-NYC-002', mac_address: 'a0:36:9f:1c:8e:2d', machine_uuid: '8B7E2FA1-1234-5678-ABCD-EF0123456789', camera_serial: '87654321', registration_status: 'ACTIVE', last_seen: '2026-06-13T10:01:00Z' },
  { uuid: 'DEV-003', company_uuid: 'COM-001', screen_uuid: 'SCR-004', screen_name: 'Kiosk Main', hostname: 'XARA-MALL-001', mac_address: '00:1b:44:11:3a:b7', machine_uuid: 'C9D8E7F6-9876-5432-FEDC-BA9876543210', camera_serial: '11223344', registration_status: 'ACTIVE', last_seen: '2026-06-13T09:58:00Z' },
  { uuid: 'DEV-004', company_uuid: 'COM-001', screen_uuid: 'SCR-005', screen_name: 'Kiosk Promo', hostname: 'XARA-MALL-002', mac_address: '2c:f0:5d:21:aa:99', machine_uuid: 'D1E2F3A4-1111-2222-3333-444455556666', camera_serial: '55667788', registration_status: 'OFFLINE', last_seen: '2026-06-12T14:30:00Z' },
  { uuid: 'DEV-005', company_uuid: 'COM-001', screen_uuid: 'SCR-006', screen_name: 'Gate A Screen', hostname: 'XARA-JFK-001', mac_address: '98:76:54:32:10:fe', machine_uuid: 'E5F6G7H8-AAAA-BBBB-CCCC-DDDDEEEEFFFFG', camera_serial: '99887766', registration_status: 'ACTIVE', last_seen: '2026-06-13T10:00:00Z' },
  { uuid: 'DEV-006', company_uuid: 'COM-002', screen_uuid: 'SCR-008', screen_name: 'Menu Board 1', hostname: 'XARA-CHI-001', mac_address: 'dc:a6:32:01:23:45', machine_uuid: 'F9E8D7C6-5555-6666-7777-888899990000', camera_serial: '44332211', registration_status: 'ACTIVE', last_seen: '2026-06-13T10:03:00Z' },
  { uuid: 'DEV-007', company_uuid: 'COM-002', screen_uuid: 'SCR-009', screen_name: 'Menu Board 2', hostname: 'XARA-CHI-002', mac_address: '3c:22:fb:61:77:8a', machine_uuid: 'A1B2C3D4-EEEE-FFFF-0000-111122223333', camera_serial: '22334455', registration_status: 'OFFLINE', last_seen: '2026-06-11T18:00:00Z' },
  { uuid: 'DEV-008', company_uuid: 'COM-003', screen_uuid: 'SCR-010', screen_name: 'Product Showcase', hostname: 'XARA-SF-001', mac_address: 'b8:27:eb:fe:dc:ba', machine_uuid: 'B5C6D7E8-9999-AAAA-BBBB-CCCCDDDDEEEE', camera_serial: '66778899', registration_status: 'ACTIVE', last_seen: '2026-06-13T09:45:00Z' },
  { uuid: 'DEV-009', company_uuid: null, screen_uuid: null, screen_name: null, hostname: 'XARA-NEW-001', mac_address: 'f0:de:f1:11:22:33', machine_uuid: 'C9D0E1F2-0000-1111-2222-333344445555', camera_serial: 'NOT_CONNECTED', registration_status: 'REGISTERED', last_seen: '2026-06-13T08:00:00Z' },
]

// ─── USERS ───────────────────────────────────────────────────────────────────
export const users = [
  { uuid: 'USR-001', company_uuid: 'COM-001', company_name: 'Retail Corp', branch_uuid: null, full_name: 'Sarah Johnson', email: 'admin@company.com', phone: '+1-555-1100', role: 'COMPANY_ADMIN', status: 'ACTIVE', created: '2025-01-20' },
  { uuid: 'USR-002', company_uuid: 'COM-001', company_name: 'Retail Corp', branch_uuid: 'FCT-A1B2C3D4', full_name: 'Tom Davis', email: 'tom@company.com', phone: '+1-555-1101', role: 'BRANCH_USER', status: 'ACTIVE', created: '2025-02-10' },
  { uuid: 'USR-003', company_uuid: 'COM-001', company_name: 'Retail Corp', branch_uuid: 'FCT-E5F6G7H8', full_name: 'Lisa Park', email: 'lisa@company.com', phone: '+1-555-1102', role: 'BRANCH_USER', status: 'ACTIVE', created: '2025-03-05' },
  { uuid: 'USR-004', company_uuid: 'COM-002', company_name: 'FoodChain Ltd', branch_uuid: null, full_name: 'Chris Brown', email: 'admin@foodchain.com', phone: '+1-555-2100', role: 'COMPANY_ADMIN', status: 'ACTIVE', created: '2025-02-25' },
  { uuid: 'USR-005', company_uuid: 'COM-003', company_name: 'TechMart Inc', branch_uuid: null, full_name: 'Emma Wilson', email: 'admin@techmart.io', phone: '+1-555-3100', role: 'COMPANY_ADMIN', status: 'INACTIVE', created: '2025-03-10' },
  { uuid: 'USR-006', company_uuid: 'COM-001', company_name: 'Retail Corp', branch_uuid: 'FCT-I9J0K1L2', full_name: 'James Lee', email: 'james@company.com', phone: '+1-555-1103', role: 'BRANCH_USER', status: 'ACTIVE', created: '2025-04-01' },
]

// ─── CATEGORIES ──────────────────────────────────────────────────────────────
export const categories = [
  {
    uuid: 'CAT-001', company_uuid: 'COM-001', name: 'Promotions', description: 'Seasonal and limited-time promotions',
    subcategories: [
      { uuid: 'SCAT-001', name: 'Summer Sale', description: 'Summer season promotions' },
      { uuid: 'SCAT-002', name: 'Holiday Deals', description: 'Holiday season content' },
      { uuid: 'SCAT-003', name: 'Flash Sales', description: '24-hour flash deals' },
    ]
  },
  {
    uuid: 'CAT-002', company_uuid: 'COM-001', name: 'Brand Awareness', description: 'Brand identity and awareness content',
    subcategories: [
      { uuid: 'SCAT-004', name: 'Corporate Identity', description: 'Brand guidelines content' },
      { uuid: 'SCAT-005', name: 'Product Launches', description: 'New product announcements' },
    ]
  },
  {
    uuid: 'CAT-003', company_uuid: 'COM-001', name: 'Informational', description: 'Store information and wayfinding',
    subcategories: [
      { uuid: 'SCAT-006', name: 'Store Hours', description: 'Opening hours information' },
      { uuid: 'SCAT-007', name: 'Wayfinding', description: 'Navigation and directions' },
    ]
  },
  {
    uuid: 'CAT-004', company_uuid: 'COM-001', name: 'Loyalty Program', description: 'Customer loyalty and rewards',
    subcategories: [
      { uuid: 'SCAT-008', name: 'Points Rewards', description: 'Loyalty points program' },
    ]
  },
  {
    uuid: 'CAT-005', company_uuid: 'COM-001', name: 'Social Media', description: 'Social media integrations and UGC',
    subcategories: []
  },
]

// ─── CONTENT ─────────────────────────────────────────────────────────────────
export const contentItems = [
  { uuid: 'CNT-001', company_uuid: 'COM-001', category_uuid: 'CAT-001', category_name: 'Promotions', name: 'Summer Sale Banner', type: 'IMAGE', file_url: '/mock/summer-sale.jpg', duration_sec: 10, file_size_bytes: 2097152, status: 'ACTIVE', tags: ['summer', 'sale', '2026'], created: '2026-05-01' },
  { uuid: 'CNT-002', company_uuid: 'COM-001', category_uuid: 'CAT-001', category_name: 'Promotions', name: 'Flash Sale Video', type: 'VIDEO', file_url: '/mock/flash-sale.mp4', duration_sec: 30, file_size_bytes: 52428800, status: 'ACTIVE', tags: ['flash', 'sale', 'urgent'], created: '2026-05-10' },
  { uuid: 'CNT-003', company_uuid: 'COM-001', category_uuid: 'CAT-002', category_name: 'Brand Awareness', name: 'Brand Story', type: 'VIDEO', file_url: '/mock/brand-story.mp4', duration_sec: 60, file_size_bytes: 104857600, status: 'ACTIVE', tags: ['brand', 'story', 'Q2'], created: '2026-04-15' },
  { uuid: 'CNT-004', company_uuid: 'COM-001', category_uuid: 'CAT-002', category_name: 'Brand Awareness', name: 'Product Launch Teaser', type: 'IMAGE', file_url: '/mock/product-launch.jpg', duration_sec: 15, file_size_bytes: 3145728, status: 'ACTIVE', tags: ['product', 'launch', 'new'], created: '2026-05-20' },
  { uuid: 'CNT-005', company_uuid: 'COM-001', category_uuid: 'CAT-003', category_name: 'Informational', name: 'Store Hours Display', type: 'HTML', file_url: '/mock/store-hours.html', duration_sec: 10, file_size_bytes: 10240, status: 'ACTIVE', tags: ['hours', 'info'], created: '2026-03-01' },
  { uuid: 'CNT-006', company_uuid: 'COM-001', category_uuid: 'CAT-004', category_name: 'Loyalty Program', name: 'Loyalty Card Promo', type: 'IMAGE', file_url: '/mock/loyalty.jpg', duration_sec: 12, file_size_bytes: 1572864, status: 'ACTIVE', tags: ['loyalty', 'rewards', 'points'], created: '2026-04-01' },
  { uuid: 'CNT-007', company_uuid: 'COM-001', category_uuid: 'CAT-001', category_name: 'Promotions', name: 'Weekend Deals', type: 'IMAGE', file_url: '/mock/weekend.jpg', duration_sec: 8, file_size_bytes: 1048576, status: 'INACTIVE', tags: ['weekend', 'deals'], created: '2026-05-25' },
  { uuid: 'CNT-008', company_uuid: 'COM-001', category_uuid: 'CAT-005', category_name: 'Social Media', name: 'Instagram Feed', type: 'HTML', file_url: '/mock/instagram.html', duration_sec: 20, file_size_bytes: 20480, status: 'PROCESSING', tags: ['social', 'instagram'], created: '2026-06-01' },
]

// ─── CAMPAIGNS ───────────────────────────────────────────────────────────────
export const campaigns = [
  {
    uuid: 'CMP-001', company_uuid: 'COM-001', name: 'Summer Sale 2026', description: 'Main summer promotional campaign across all screens', status: 'ACTIVE', start_date: '2026-06-01', end_date: '2026-08-31', screens_assigned: 3, content_items: [
      { uuid: 'CCI-001', content_uuid: 'CNT-001', content_name: 'Summer Sale Banner', content_type: 'IMAGE', display_order: 1, duration_sec: 10 },
      { uuid: 'CCI-002', content_uuid: 'CNT-002', content_name: 'Flash Sale Video', content_type: 'VIDEO', display_order: 2, duration_sec: 30 },
      { uuid: 'CCI-003', content_uuid: 'CNT-006', content_name: 'Loyalty Card Promo', content_type: 'IMAGE', display_order: 3, duration_sec: 12 },
    ],
    created: '2026-05-15',
  },
  {
    uuid: 'CMP-002', company_uuid: 'COM-001', name: 'Loyalty Program', description: 'Customer loyalty rewards and points promotion', status: 'ACTIVE', start_date: '2026-04-01', end_date: '2026-12-31', screens_assigned: 2, content_items: [
      { uuid: 'CCI-004', content_uuid: 'CNT-006', content_name: 'Loyalty Card Promo', content_type: 'IMAGE', display_order: 1, duration_sec: 12 },
      { uuid: 'CCI-005', content_uuid: 'CNT-005', content_name: 'Store Hours Display', content_type: 'HTML', display_order: 2, duration_sec: 10 },
    ],
    created: '2026-03-20',
  },
  {
    uuid: 'CMP-003', company_uuid: 'COM-001', name: 'Brand Awareness Q2', description: 'Q2 brand storytelling campaign', status: 'SCHEDULED', start_date: '2026-07-01', end_date: '2026-09-30', screens_assigned: 4, content_items: [
      { uuid: 'CCI-006', content_uuid: 'CNT-003', content_name: 'Brand Story', content_type: 'VIDEO', display_order: 1, duration_sec: 60 },
      { uuid: 'CCI-007', content_uuid: 'CNT-004', content_name: 'Product Launch Teaser', content_type: 'IMAGE', display_order: 2, duration_sec: 15 },
    ],
    created: '2026-06-01',
  },
  {
    uuid: 'CMP-004', company_uuid: 'COM-001', name: 'Holiday Preview', description: 'Early holiday season teaser', status: 'DRAFT', start_date: null, end_date: null, screens_assigned: 0, content_items: [],
    created: '2026-06-10',
  },
  {
    uuid: 'CMP-005', company_uuid: 'COM-001', name: 'Spring Clearance', description: 'End of spring clearance sale', status: 'COMPLETED', start_date: '2026-03-01', end_date: '2026-05-31', screens_assigned: 5, content_items: [
      { uuid: 'CCI-008', content_uuid: 'CNT-001', content_name: 'Summer Sale Banner', content_type: 'IMAGE', display_order: 1, duration_sec: 10 },
    ],
    created: '2026-02-15',
  },
]

// ─── SCHEDULES ───────────────────────────────────────────────────────────────
export const schedules = [
  { uuid: 'SCH-001', screen_uuid: 'SCR-001', screen_name: 'Entrance Display', campaign_uuid: 'CMP-001', campaign_name: 'Summer Sale 2026', start_date: '2026-06-01', end_date: '2026-08-31', start_time: '08:00', end_time: '22:00', days_of_week: [0,1,2,3,4,5,6], priority: 1, status: 'ACTIVE' },
  { uuid: 'SCH-002', screen_uuid: 'SCR-002', screen_name: 'Checkout Screen', campaign_uuid: 'CMP-002', campaign_name: 'Loyalty Program', start_date: '2026-04-01', end_date: '2026-12-31', start_time: '09:00', end_time: '21:00', days_of_week: [1,2,3,4,5], priority: 1, status: 'ACTIVE' },
  { uuid: 'SCH-003', screen_uuid: 'SCR-004', screen_name: 'Kiosk Main', campaign_uuid: 'CMP-001', campaign_name: 'Summer Sale 2026', start_date: '2026-06-01', end_date: '2026-08-31', start_time: null, end_time: null, days_of_week: [0,1,2,3,4,5,6], priority: 1, status: 'ACTIVE' },
  { uuid: 'SCH-004', screen_uuid: 'SCR-006', screen_name: 'Gate A Screen', campaign_uuid: 'CMP-003', campaign_name: 'Brand Awareness Q2', start_date: '2026-07-01', end_date: '2026-09-30', start_time: '06:00', end_time: '23:00', days_of_week: [0,1,2,3,4,5,6], priority: 1, status: 'ACTIVE' },
  { uuid: 'SCH-005', screen_uuid: 'SCR-008', screen_name: 'Menu Board 1', campaign_uuid: 'CMP-001', campaign_name: 'Summer Sale 2026', start_date: '2026-06-15', end_date: '2026-07-31', start_time: '10:00', end_time: '20:00', days_of_week: [0,6], priority: 2, status: 'ACTIVE' },
  { uuid: 'SCH-006', screen_uuid: 'SCR-001', screen_name: 'Entrance Display', campaign_uuid: 'CMP-003', campaign_name: 'Brand Awareness Q2', start_date: '2026-07-01', end_date: '2026-09-30', start_time: '22:00', end_time: '08:00', days_of_week: [1,2,3,4,5], priority: 2, status: 'INACTIVE' },
]

// ─── ANALYTICS DATA ───────────────────────────────────────────────────────────
export const analyticsData = {
  // 7-day daily totals
  dailyTrend: [
    { date: 'Jun 7', count: 8420, impressions: 12630 },
    { date: 'Jun 8', count: 9105, impressions: 13658 },
    { date: 'Jun 9', count: 7820, impressions: 11730 },
    { date: 'Jun 10', count: 10240, impressions: 15360 },
    { date: 'Jun 11', count: 11380, impressions: 17070 },
    { date: 'Jun 12', count: 9950, impressions: 14925 },
    { date: 'Jun 13', count: 12847, impressions: 19271 },
  ],
  // Hourly breakdown for today
  hourlyToday: [
    { hour: '6am', count: 180 }, { hour: '7am', count: 420 }, { hour: '8am', count: 890 },
    { hour: '9am', count: 1240 }, { hour: '10am', count: 1480 }, { hour: '11am', count: 1620 },
    { hour: '12pm', count: 1890 }, { hour: '1pm', count: 1750 }, { hour: '2pm', count: 1580 },
    { hour: '3pm', count: 1420 }, { hour: '4pm', count: 1560 }, { hour: '5pm', count: 1820 },
    { hour: '6pm', count: 1490 }, { hour: '7pm', count: 1120 }, { hour: '8pm', count: 870 },
    { hour: '9pm', count: 620 }, { hour: '10pm', count: 310 }, { hour: '11pm', count: 145 },
  ],
  // Top screens
  topScreens: [
    { screen_name: 'Entrance Display', branch: 'Downtown Store', total: 4820, peak: 287 },
    { screen_name: 'Menu Board 1', branch: 'Central Kitchen HQ', total: 3940, peak: 241 },
    { screen_name: 'Kiosk Main', branch: 'Mall Kiosk', total: 2890, peak: 198 },
    { screen_name: 'Gate A Screen', branch: 'Airport Terminal', total: 2640, peak: 176 },
    { screen_name: 'Checkout Screen', branch: 'Downtown Store', total: 2190, peak: 142 },
  ],
  kpis: {
    totalCompanies: 24,
    activeDevices: 187,
    runningCampaigns: 43,
    impressionsToday: 12847,
    activeScreens: 10,
    devicesOnline: 7,
  },
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────
export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function getRelativeTime(dateStr: string | null): string {
  if (!dateStr) return 'Never'
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}
