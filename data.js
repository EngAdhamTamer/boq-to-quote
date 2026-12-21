/* عَرض سعر · BOQ to quote — demo data for one Cairo fit-out job. */
window.BOQ = (function () {
  const project = {
    ref: 'BOQ-2026-014',
    name: { en: 'Nasr City clinic fit-out', ar: 'تشطيب عيادة مدينة نصر' },
    client: { en: 'Client: Dr. Hala Mostafa', ar: 'العميل: د. هالة مصطفى' },
    place: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    date: '2026-12-20',
    validity: 21,
    payment: { en: '40% on award, 50% on progress, 10% on handover', ar: '٤٠٪ عند الترسية، ٥٠٪ مع التقدم، ١٠٪ عند التسليم' }
  };

  const trades = [
    { id: 'elec', name: { en: 'Electrical', ar: 'الكهرباء' } },
    { id: 'plumb', name: { en: 'Plumbing', ar: 'الصحي' } },
    { id: 'finish', name: { en: 'Finishing', ar: 'التشطيبات' } },
    { id: 'hvac', name: { en: 'HVAC', ar: 'التكييف' } }
  ];

  const lines = [
    { id: 'L-01', trade: 'elec', desc: { en: 'PVC conduit 20 mm, chased in wall', ar: 'مواسير PVC ٢٠ مم، محفورة في الحائط' }, unit: { en: 'm', ar: 'متر' }, qty: 420, material: 38, hours: 0.12 },
    { id: 'L-02', trade: 'elec', desc: { en: 'Single core cable 3×2.5 mm²', ar: 'سلك ٣×٢٫٥ مم²' }, unit: { en: 'm', ar: 'متر' }, qty: 640, material: 26, hours: 0.05 },
    { id: 'L-03', trade: 'elec', desc: { en: 'Double socket outlet, flush', ar: 'مخرج كهرباء مزدوج، مدفون' }, unit: { en: 'no.', ar: 'عدد' }, qty: 46, material: 145, hours: 0.45 },
    { id: 'L-04', trade: 'elec', desc: { en: 'Distribution board, 12 way', ar: 'لوحة توزيع ١٢ خط' }, unit: { en: 'no.', ar: 'عدد' }, qty: 3, material: 4200, hours: 3.5 },
    { id: 'L-05', trade: 'plumb', desc: { en: 'PPR pipe 25 mm, hot and cold', ar: 'مواسير PPR ٢٥ مم، ساخن وبارد' }, unit: { en: 'm', ar: 'متر' }, qty: 210, material: 54, hours: 0.22 },
    { id: 'L-06', trade: 'plumb', desc: { en: 'Wall hung WC with concealed cistern', ar: 'قاعدة معلقة مع صندوق مخفي' }, unit: { en: 'no.', ar: 'عدد' }, qty: 6, material: 3850, hours: 2.4 },
    { id: 'L-07', trade: 'plumb', desc: { en: 'Floor drain, stainless', ar: 'بلاعة أرضية ستانلس' }, unit: { en: 'no.', ar: 'عدد' }, qty: 9, material: 320, hours: 0.6 },
    { id: 'L-08', trade: 'finish', desc: { en: 'Gypsum board ceiling, painted', ar: 'أسقف جبس بورد، دهان' }, unit: { en: 'm²', ar: 'م²' }, qty: 168, material: 210, hours: 0.55 },
    { id: 'L-09', trade: 'finish', desc: { en: 'Ceramic floor tiles 60×60', ar: 'سيراميك أرضيات ٦٠×٦٠' }, unit: { en: 'm²', ar: 'م²' }, qty: 132, material: 285, hours: 0.7 },
    { id: 'L-10', trade: 'finish', desc: { en: 'Wall paint, two coats', ar: 'دهان حوائط، وجهين' }, unit: { en: 'm²', ar: 'م²' }, qty: 410, material: 62, hours: 0.18 },
    { id: 'L-11', trade: 'hvac', desc: { en: 'Split unit 2.25 kW, supplied and fixed', ar: 'تكييف سبليت ٢٫٢٥ ك.و، توريد وتركيب' }, unit: { en: 'no.', ar: 'عدد' }, qty: 7, material: 24500, hours: 4.5 },
    { id: 'L-12', trade: 'hvac', desc: { en: 'Copper pipe pair with insulation', ar: 'مواسير نحاس مزدوجة بالعزل' }, unit: { en: 'm', ar: 'متر' }, qty: 84, material: 340, hours: 0.35 }
  ];

  const defaults = { labourRate: 95, waste: 7, overhead: 12, margin: 15, vat: 14 };

  return { project, trades, lines, defaults };
})();
