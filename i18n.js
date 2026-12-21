/* Every visible string, English and Arabic. No literal copy in app.js. */
window.BOQI18N = (function () {
  let lang = 'en';
  const S = {
    'app.name':      { en: 'Quotation', ar: 'عرض سعر' },
    'app.sub':       { en: 'Bill of quantities · Cairo, Egypt', ar: 'مقايسة · القاهرة، مصر' },
    'menu':          { en: 'Open menu', ar: 'افتح القائمة' },
    'menu.close':    { en: 'Close menu', ar: 'اقفل القائمة' },
    'nav.sections':  { en: 'Sections', ar: 'الأقسام' },
    'nav.boq':       { en: 'Bill of quantities', ar: 'المقايسة' },
    'nav.quote':     { en: 'Quote', ar: 'عرض السعر' },
    'nav.rates':     { en: 'Rates', ar: 'المعدلات' },
    'lang':          { en: 'العربية', ar: 'English' },
    'demo':          { en: 'Demo data', ar: 'بيانات تجريبية' },

    'boq.eyebrow':   { en: 'Bill of quantities', ar: 'المقايسة' },
    'boq.title':     { en: 'Twelve lines, priced one by one', ar: '١٢ بند، بسعر لكل واحد' },
    'boq.sub':       { en: 'Each line is costed from the material rate and the labour hours it actually takes. Nothing is a lump sum.', ar: 'كل بند بيتحسب من سعر المادة وساعات العمل اللي بياخدها فعلاً. مفيش مبلغ جزافي.' },
    'boq.search':    { en: 'Search the line, trade or unit', ar: 'دور على بند أو تخصص أو وحدة' },
    'boq.all':       { en: 'All trades', ar: 'كل التخصصات' },
    'boq.count':     { en: '{n} lines', ar: '{n} بند' },
    'boq.nomatch':   { en: 'No line matches that search.', ar: 'مفيش بند مطابق للبحث.' },
    'boq.col.line':  { en: 'Line', ar: 'البند' },
    'boq.col.qty':   { en: 'Qty', ar: 'الكمية' },
    'boq.col.cost':  { en: 'Cost', ar: 'التكلفة' },
    'boq.col.price': { en: 'Price', ar: 'السعر' },
    'boq.open':      { en: 'Open line', ar: 'افتح البند' },

    'kpi.lines':     { en: 'Lines priced', ar: 'بنود مسعّرة' },
    'kpi.cost':      { en: 'Cost to deliver', ar: 'تكلفة التنفيذ' },
    'kpi.price':     { en: 'Quote total', ar: 'إجمالي العرض' },
    'kpi.margin':    { en: 'Margin after overhead', ar: 'الهامش بعد المصاريف' },
    'kpi.margin.sub':{ en: '{v} on the price', ar: '{v} من السعر' },

    'line.back':     { en: 'Back to the bill', ar: 'رجوع للمقايسة' },
    'line.unit':     { en: 'Unit', ar: 'الوحدة' },
    'line.qty':      { en: 'Quantity', ar: 'الكمية' },
    'line.build':    { en: 'How this line is priced', ar: 'إزاي البند ده اتسعّر' },
    'line.mat':      { en: 'Material', ar: 'المواد' },
    'line.mat.rate': { en: '{q} {u} × {rate}', ar: '{q} {u} × {rate}' },
    'line.waste':    { en: 'Waste and breakage {p}', ar: 'الهالك والتكسير {p}' },
    'line.lab':      { en: 'Labour {h} h × {rate}/h', ar: 'عمالة {h} س × {rate}/س' },
    'line.cost':     { en: 'Line cost', ar: 'تكلفة البند' },
    'line.over':     { en: 'Share of overhead {p}', ar: 'نصيب المصاريف {p}' },
    'line.marg':     { en: 'Margin {p}', ar: 'الهامش {p}' },
    'line.price':    { en: 'Line price', ar: 'سعر البند' },
    'line.unitprice':{ en: 'Price per {u}', ar: 'سعر {u}' },
    'line.rates':    { en: 'Rates used', ar: 'المعدلات المستخدمة' },

    'quote.eyebrow': { en: 'Quotation', ar: 'عرض السعر' },
    'quote.title':   { en: 'The quote, built up from the bill', ar: 'العرض، مبني من المقايسة' },
    'quote.sub':     { en: 'Trade by trade, then the ladder from cost to the number the client signs.', ar: 'تخصص تخصص، وبعدين السلم من التكلفة للرقم اللي العميل بيمضيه.' },
    'quote.trade':   { en: 'Trade', ar: 'التخصص' },
    'quote.lines':   { en: '{n} lines', ar: '{n} بند' },
    'quote.ladder':  { en: 'From cost to price', ar: 'من التكلفة للسعر' },
    'quote.cost':    { en: 'Direct cost, material and labour', ar: 'التكلفة المباشرة، مواد وعمالة' },
    'quote.over':    { en: 'Overhead {p}', ar: 'مصاريف إدارية {p}' },
    'quote.marg':    { en: 'Margin {p}', ar: 'هامش {p}' },
    'quote.net':     { en: 'Before tax', ar: 'قبل الضريبة' },
    'quote.vat':     { en: 'VAT {p}', ar: 'ضريبة {p}' },
    'quote.total':   { en: 'Total to sign', ar: 'الإجمالي للتوقيع' },
    'quote.terms':   { en: 'Terms', ar: 'الشروط' },
    'quote.validity':{ en: 'Valid for {n} days from {d}', ar: 'ساري {n} يوم من {d}' },
    'quote.payment': { en: 'Payment', ar: 'الدفع' },
    'quote.print':   { en: 'Print or save as PDF', ar: 'اطبع أو احفظ PDF' },
    'quote.empty':   { en: 'No lines to quote yet.', ar: 'مفيش بنود لعرضها.' },

    'rates.eyebrow': { en: 'Rates', ar: 'المعدلات' },
    'rates.title':   { en: 'The five numbers behind every price', ar: 'الأرقام الخمسة اللي ورا كل سعر' },
    'rates.sub':     { en: 'Change any of them and the whole quote moves. These are the assumptions a contractor argues about.', ar: 'غيّر أي رقم منهم والعرض كله بيتحرك. دي الافتراضات اللي المقاول بيتناقش فيها.' },
    'rates.labour':  { en: 'Labour rate, per hour', ar: 'سعر ساعة العمالة' },
    'rates.waste':   { en: 'Waste and breakage, %', ar: 'الهالك والتكسير، ٪' },
    'rates.over':    { en: 'Overhead, % of cost', ar: 'المصاريف الإدارية، ٪ من التكلفة' },
    'rates.margin':  { en: 'Margin, % on cost and overhead', ar: 'الهامش، ٪ على التكلفة والمصاريف' },
    'rates.vat':     { en: 'VAT, %', ar: 'الضريبة، ٪' },
    'rates.reset':   { en: 'Back to the defaults', ar: 'رجّع الافتراضي' },
    'rates.saved':   { en: 'Rates updated. Every line and the quote total were recalculated.', ar: 'المعدلات اتحدثت. كل بند وإجمالي العرض اتحسبوا من جديد.' },

    'flash.qty':     { en: 'Quantity for {item} is now {q}.', ar: 'كمية {item} بقت {q}.' },
    'flash.rates':   { en: 'Rates updated. The quote moved from {from} to {to}.', ar: 'المعدلات اتحدثت. العرض اتحرك من {from} لـ {to}.' },

    'foot.note':     { en: 'A demo. The project, the client, the rates and the prices are generated, and nothing leaves this page.', ar: 'ديمو. المشروع والعميل والمعدلات والأسعار متولّدة، ومفيش بيانات بتطلع من الصفحة دي.' },
    'foot.reset':    { en: 'Reset the demo', ar: 'رجّع الديمو' }
  };
  const t = (k, p) => {
    const e = S[k]; let s = e ? (e[lang] || e.en) : k;
    if (p) Object.keys(p).forEach(x => { s = s.split('{' + x + '}').join(p[x]); });
    return s;
  };
  const L = o => (o && (o[lang] || o.en)) || '';
  const num = (n, d) => {
    const v = Number(n || 0).toFixed(d == null ? 0 : d);
    const parts = v.split('.');
    let whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    let out = parts[1] ? whole + '.' + parts[1] : whole;
    if (lang === 'ar') out = out.replace(/[0-9]/g, c => '٠١٢٣٤٥٦٧٨٩'[+c]).replace(/,/g, '٬').replace(/\./g, '٫');
    return out;
  };
  const money = n => num(Math.round(n), 0) + (lang === 'ar' ? ' ج.م' : ' EGP');
  const pct = n => num(n, 0) + (lang === 'ar' ? '٪' : '%');
  return { t, L, num, money, pct, set: l => { lang = l; }, get lang() { return lang; } };
})();
