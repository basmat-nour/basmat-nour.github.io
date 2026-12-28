/* ============================================================
   بطولة جسور الرمضانية 2027 — بيانات الجداول والنتائج
   المصدر: الجدول الرسمي (PDF، 5 صفحات) الواصل 28 ديسمبر 2026.

   طريقة تحديث النتائج:
   ضع النتيجة في الكائن results بالأسفل، بمفتاح رقم المباراة (id)
   والقيمة [أهداف الفريق الأول, أهداف الفريق الثاني] بنفس ترتيب
   اسمي الفريقين في الجدول. مثال:  'w-r1-1': [3, 1]
   جداول الترتيب والأدوار الإقصائية بتتحدّث أوتوماتيك من هنا،
   ومحتاجش تعدّل أي حاجة في الـ HTML.
   ============================================================ */
window.JUSOOR_SCHEDULE = {

  meta: {
    edition: 'النسخة الثالثة',
    season: 'رمضان ١٤٤٨ هـ · فبراير–مارس ٢٠٢٧'
  },

  venue: {
    groupStage: 'الملاعب الخارجية بالمركز الأولمبي بالمعادي (ملعب 1، ملعب 2، ملعب 3)',
    knockout: 'الصالة المغطاة بالمركز الأولمبي بالمعادي',
    timezone: 'كل المواعيد بتوقيت القاهرة'
  },

  /* ====== مكان تسجيل النتائج (المكان الوحيد اللي بتتعدل فيه) ====== */
  results: {
    // 'w-r1-1': [2, 1],
  },

  women: {
    key: 'women',
    label: 'بطولة السيدات',
    kicker: '٠١',
    tagline: '٨ فرق · مجموعتان · ٣ جولات · نصف نهائي ونهائي',
    groups: [
      { id: 'A', name: 'المجموعة الأولى', teams: ['صناعات الفرصة', 'شعلة حماس', 'بنات المستقبل', 'نجمات جسور'] },
      { id: 'B', name: 'المجموعة الثانية', teams: ['جسور الأمل', 'صاحبات التحدي', 'طاقة نور', 'بنات الشمس'] }
    ],
    rounds: [
      {
        name: 'الجولة الأولى', day: 'السبت', date: '١٣ فبراير ٢٠٢٧', hijri: '٦ رمضان', dnum: '13', dmon: 'فبراير',
        matches: [
          { id: 'w-r1-1', group: 'A', home: 'صناعات الفرصة', away: 'شعلة حماس', time: '9:15', pitch: 'ملعب 1' },
          { id: 'w-r1-2', group: 'A', home: 'بنات المستقبل', away: 'نجمات جسور', time: '9:15', pitch: 'ملعب 2' },
          { id: 'w-r1-3', group: 'B', home: 'طاقة نور', away: 'بنات الشمس', time: '9:50', pitch: 'ملعب 1' },
          { id: 'w-r1-4', group: 'B', home: 'جسور الأمل', away: 'صاحبات التحدي', time: '9:50', pitch: 'ملعب 2' }
        ]
      },
      {
        name: 'الجولة الثانية', day: 'الاثنين', date: '١٥ فبراير ٢٠٢٧', hijri: '٨ رمضان', dnum: '15', dmon: 'فبراير',
        matches: [
          { id: 'w-r2-1', group: 'A', home: 'شعلة حماس', away: 'بنات المستقبل', time: '7:45', pitch: 'ملعب 2' },
          { id: 'w-r2-2', group: 'A', home: 'نجمات جسور', away: 'صناعات الفرصة', time: '7:45', pitch: 'ملعب 3' },
          { id: 'w-r2-3', group: 'B', home: 'صاحبات التحدي', away: 'طاقة نور', time: '8:15', pitch: 'ملعب 2' },
          { id: 'w-r2-4', group: 'B', home: 'بنات الشمس', away: 'جسور الأمل', time: '8:15', pitch: 'ملعب 3' }
        ]
      },
      {
        name: 'الجولة الثالثة', day: 'السبت', date: '٢٠ فبراير ٢٠٢٧', hijri: '١٣ رمضان', dnum: '20', dmon: 'فبراير',
        matches: [
          { id: 'w-r3-1', group: 'A', home: 'صناعات الفرصة', away: 'بنات المستقبل', time: '9:15', pitch: 'ملعب 1' },
          { id: 'w-r3-2', group: 'A', home: 'نجمات جسور', away: 'شعلة حماس', time: '9:15', pitch: 'ملعب 2' },
          { id: 'w-r3-3', group: 'B', home: 'جسور الأمل', away: 'طاقة نور', time: '9:50', pitch: 'ملعب 1' },
          { id: 'w-r3-4', group: 'B', home: 'بنات الشمس', away: 'صاحبات التحدي', time: '9:50', pitch: 'ملعب 2' }
        ]
      }
    ],
    knockout: [
      {
        round: 'نصف النهائي', short: 'س1', id: 'w-sf-1', label: 'نصف النهائي',
        home: { type: 'rank', group: 'A', pos: 1 }, away: { type: 'rank', group: 'B', pos: 2 },
        day: 'الاثنين', date: '٢٢ فبراير ٢٠٢٧', hijri: '١٥ رمضان', time: '8:55', pitch: 'ملعب 1'
      },
      {
        round: 'نصف النهائي', short: 'س2', id: 'w-sf-2', label: 'نصف النهائي',
        home: { type: 'rank', group: 'B', pos: 1 }, away: { type: 'rank', group: 'A', pos: 2 },
        day: 'الاثنين', date: '٢٢ فبراير ٢٠٢٧', hijri: '١٥ رمضان', time: '8:55', pitch: 'ملعب 3'
      },
      {
        round: 'النهائي', short: 'النهائي', id: 'w-final', label: 'المباراة النهائية', final: true,
        home: { type: 'winner', match: 'w-sf-1' }, away: { type: 'winner', match: 'w-sf-2' },
        day: 'الجمعة', date: '٥ مارس ٢٠٢٧', hijri: '٢٦ رمضان', time: null, hall: true
      }
    ]
  },

  men: {
    key: 'men',
    label: 'بطولة الرجال',
    kicker: '٠٢',
    tagline: '١٦ فريقاً · ٤ مجموعات · ٣ جولات · ربع نهائي ونصف نهائي ونهائي',
    groups: [
      { id: 'A', name: 'المجموعة الأولى', teams: ['أبطال التحدي', 'الأحلام', 'قوة الإرادة', 'القمة'] },
      { id: 'B', name: 'المجموعة الثانية', teams: ['أهدافي', 'إرادة', 'فرسان المستقبل', 'الاتحاد'] },
      { id: 'C', name: 'المجموعة الثالثة', teams: ['جيل جديد', 'طموح بلا حدود', 'مستقبل مشرق', 'مع بعض أقوى'] },
      { id: 'D', name: 'المجموعة الرابعة', teams: ['عزيمة لا تنكسر', 'معاً للنجاح', 'شعلة الأمل', 'التعاون'] }
    ],
    rounds: [
      {
        name: 'الجولة الأولى', day: 'السبت', date: '١٣ فبراير ٢٠٢٧', hijri: '٦ رمضان', dnum: '13', dmon: 'فبراير',
        matches: [
          { id: 'm-r1-1', group: 'A', home: 'أبطال التحدي', away: 'الأحلام', time: '10:25', pitch: 'ملعب 1' },
          { id: 'm-r1-2', group: 'A', home: 'قوة الإرادة', away: 'القمة', time: '10:25', pitch: 'ملعب 2' },
          { id: 'm-r1-3', group: 'B', home: 'أهدافي', away: 'إرادة', time: '11:00', pitch: 'ملعب 1' },
          { id: 'm-r1-4', group: 'B', home: 'فرسان المستقبل', away: 'الاتحاد', time: '11:00', pitch: 'ملعب 2' },
          { id: 'm-r1-5', group: 'C', home: 'جيل جديد', away: 'طموح بلا حدود', time: '11:35', pitch: 'ملعب 1' },
          { id: 'm-r1-6', group: 'C', home: 'مستقبل مشرق', away: 'مع بعض أقوى', time: '11:35', pitch: 'ملعب 2' },
          { id: 'm-r1-7', group: 'D', home: 'عزيمة لا تنكسر', away: 'معاً للنجاح', time: '12:10', pitch: 'ملعب 1' },
          { id: 'm-r1-8', group: 'D', home: 'شعلة الأمل', away: 'التعاون', time: '12:10', pitch: 'ملعب 2' }
        ]
      },
      {
        name: 'الجولة الثانية', day: 'الاثنين', date: '١٥ فبراير ٢٠٢٧', hijri: '٨ رمضان', dnum: '15', dmon: 'فبراير',
        matches: [
          { id: 'm-r2-1', group: 'A', home: 'الأحلام', away: 'قوة الإرادة', time: '8:50', pitch: 'ملعب 1' },
          { id: 'm-r2-2', group: 'A', home: 'القمة', away: 'أبطال التحدي', time: '8:50', pitch: 'ملعب 3' },
          { id: 'm-r2-3', group: 'B', home: 'إرادة', away: 'فرسان المستقبل', time: '9:25', pitch: 'ملعب 1' },
          { id: 'm-r2-4', group: 'B', home: 'الاتحاد', away: 'أهدافي', time: '9:25', pitch: 'ملعب 3' },
          { id: 'm-r2-5', group: 'C', home: 'طموح بلا حدود', away: 'مستقبل مشرق', time: '10:00', pitch: 'ملعب 1' },
          { id: 'm-r2-6', group: 'C', home: 'مع بعض أقوى', away: 'جيل جديد', time: '10:00', pitch: 'ملعب 3' },
          { id: 'm-r2-7', group: 'D', home: 'معاً للنجاح', away: 'شعلة الأمل', time: '10:35', pitch: 'ملعب 1' },
          { id: 'm-r2-8', group: 'D', home: 'التعاون', away: 'عزيمة لا تنكسر', time: '10:35', pitch: 'ملعب 3' }
        ]
      },
      {
        name: 'الجولة الثالثة', day: 'السبت', date: '٢٠ فبراير ٢٠٢٧', hijri: '١٣ رمضان', dnum: '20', dmon: 'فبراير',
        matches: [
          { id: 'm-r3-1', group: 'A', home: 'أبطال التحدي', away: 'قوة الإرادة', time: '10:25', pitch: 'ملعب 1' },
          { id: 'm-r3-2', group: 'A', home: 'القمة', away: 'الأحلام', time: '10:25', pitch: 'ملعب 2' },
          { id: 'm-r3-3', group: 'B', home: 'أهدافي', away: 'فرسان المستقبل', time: '11:00', pitch: 'ملعب 1' },
          { id: 'm-r3-4', group: 'B', home: 'الاتحاد', away: 'إرادة', time: '11:00', pitch: 'ملعب 2' },
          { id: 'm-r3-5', group: 'C', home: 'جيل جديد', away: 'مستقبل مشرق', time: '11:35', pitch: 'ملعب 1' },
          { id: 'm-r3-6', group: 'C', home: 'مع بعض أقوى', away: 'طموح بلا حدود', time: '11:35', pitch: 'ملعب 2' },
          { id: 'm-r3-7', group: 'D', home: 'عزيمة لا تنكسر', away: 'شعلة الأمل', time: '12:10', pitch: 'ملعب 1' },
          { id: 'm-r3-8', group: 'D', home: 'التعاون', away: 'معاً للنجاح', time: '12:10', pitch: 'ملعب 2' }
        ]
      }
    ],
    knockout: [
      {
        round: 'ربع النهائي', short: 'م1', id: 'm-qf-1', label: 'ربع النهائي',
        home: { type: 'rank', group: 'A', pos: 1 }, away: { type: 'rank', group: 'B', pos: 2 },
        day: 'الاثنين', date: '٢٢ فبراير ٢٠٢٧', hijri: '١٥ رمضان', time: '7:45', pitch: 'ملعب 2'
      },
      {
        round: 'ربع النهائي', short: 'م2', id: 'm-qf-2', label: 'ربع النهائي',
        home: { type: 'rank', group: 'C', pos: 1 }, away: { type: 'rank', group: 'D', pos: 2 },
        day: 'الاثنين', date: '٢٢ فبراير ٢٠٢٧', hijri: '١٥ رمضان', time: '7:45', pitch: 'ملعب 3'
      },
      {
        round: 'ربع النهائي', short: 'م3', id: 'm-qf-3', label: 'ربع النهائي',
        home: { type: 'rank', group: 'B', pos: 1 }, away: { type: 'rank', group: 'A', pos: 2 },
        day: 'الاثنين', date: '٢٢ فبراير ٢٠٢٧', hijri: '١٥ رمضان', time: '8:15', pitch: 'ملعب 2'
      },
      {
        round: 'ربع النهائي', short: 'م4', id: 'm-qf-4', label: 'ربع النهائي',
        home: { type: 'rank', group: 'D', pos: 1 }, away: { type: 'rank', group: 'C', pos: 2 },
        day: 'الاثنين', date: '٢٢ فبراير ٢٠٢٧', hijri: '١٥ رمضان', time: '8:15', pitch: 'ملعب 3'
      },
      {
        round: 'نصف النهائي', short: 'ن1', id: 'm-sf-1', label: 'نصف النهائي',
        home: { type: 'winner', match: 'm-qf-1' }, away: { type: 'winner', match: 'm-qf-2' },
        day: 'الخميس', date: '٢٥ فبراير ٢٠٢٧', hijri: '١٨ رمضان', time: '8:45', pitch: 'ملعب 1'
      },
      {
        round: 'نصف النهائي', short: 'ن2', id: 'm-sf-2', label: 'نصف النهائي',
        home: { type: 'winner', match: 'm-qf-3' }, away: { type: 'winner', match: 'm-qf-4' },
        day: 'الخميس', date: '٢٥ فبراير ٢٠٢٧', hijri: '١٨ رمضان', time: '8:45', pitch: 'ملعب 2'
      },
      {
        round: 'النهائي', short: 'النهائي', id: 'm-final', label: 'المباراة النهائية', final: true,
        home: { type: 'winner', match: 'm-sf-1' }, away: { type: 'winner', match: 'm-sf-2' },
        day: 'الجمعة', date: '٥ مارس ٢٠٢٧', hijri: '٢٦ رمضان', time: null, hall: true
      }
    ]
  }
};
