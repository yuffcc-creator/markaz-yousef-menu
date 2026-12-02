// ============================================================================
// محرك التسعير الموحد (يُستخدم في السيرفر والمتصفح لضمان عدم التلاعب بالأسعار)
// جميع الأسعار بالريال السعودي قبل ضريبة القيمة المضافة 15%
// ============================================================================

export const VAT_RATE = 0.15;
export const MIN_ORDER_PRE_VAT = 5.0;
export const FREE_SHIP_BURAYDAH_THRESHOLD = 150.0;

export interface PricingConfig {
  printing: {
    A4: { bw: number; color: number };
    A3: { bw: number; color: number };
  };
  addons: {
    pageNum: number;
    frame: number;
    secret: number;
  };
  binding: {
    A4: {
      spiral: [number, number, number, number, number]; // <=50, <=100, <=150, <=200, <=310
      tape: number;
      thread: number;
      thermal: number;
    };
    A3: {
      spiral: [number, number, number]; // <=100, <=200, <=300
      tape: number;
      thread: number;
      thermal: number;
    };
  };
  plans: {
    A2: { bw: number; color: number };
    A1: { bw: number; color: number };
    A0: { bw: number; color: number };
  };
  wide: {
    bannerPerSqm: number;
    stickerPerSqm: number;
    stickerCutPerSqm: number;
  };
  boards: {
    rollup_85x200: number;
    foam_50x70: number;
    foam_100x70: number;
  };
  cv: {
    digitalPrice: number;
    printPrice: number;
  };
  studio: {
    stickerSheet24: number;
    notebookCoverThermal: number;
    notebooks: {
      nb60: number;
      nb100: number;
      nb150: number;
      nb200: number;
    };
  };
  features: {
    enable_studio: boolean;
    enable_large: boolean;
    enable_quotes: boolean;
    enable_curricula: boolean;
    enable_notes: boolean;
    enable_packages: boolean;
    enable_cv: boolean;
  };
}

export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  printing: {
    A4: { bw: 0.10, color: 0.25 },
    A3: { bw: 0.50, color: 2.00 },
  },
  addons: {
    pageNum: 3,
    frame: 3,
    secret: 10,
  },
  binding: {
    A4: {
      spiral: [5, 7, 10, 15, 20],
      tape: 5,
      thread: 35,
      thermal: 3,
    },
    A3: {
      spiral: [10, 20, 30],
      tape: 6,
      thread: 40,
      thermal: 6,
    },
  },
  plans: {
    A2: { bw: 5, color: 15 },
    A1: { bw: 10, color: 20 },
    A0: { bw: 15, color: 25 },
  },
  wide: {
    bannerPerSqm: 40,
    stickerPerSqm: 40,
    stickerCutPerSqm: 50,
  },
  boards: {
    rollup_85x200: 150,
    foam_50x70: 50,
    foam_100x70: 70,
  },
  cv: {
    digitalPrice: 15,
    printPrice: 25,
  },
  studio: {
    stickerSheet24: 12,
    notebookCoverThermal: 15,
    notebooks: {
      nb60: 5,
      nb100: 10,
      nb150: 15,
      nb200: 20,
    },
  },
  features: {
    enable_studio: true,
    enable_large: true,
    enable_quotes: true,
    enable_curricula: true,
    enable_notes: true,
    enable_packages: true,
    enable_cv: true,
  },
};

function pos(v: unknown, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function mergePricingConfig(raw: unknown): PricingConfig {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, any>;
  const d = DEFAULT_PRICING_CONFIG;
  const sp4 = Array.isArray(r.binding?.A4?.spiral) ? r.binding.A4.spiral : [];
  const sp3 = Array.isArray(r.binding?.A3?.spiral) ? r.binding.A3.spiral : [];
  return {
    printing: {
      A4: { bw: pos(r.printing?.A4?.bw, d.printing.A4.bw), color: pos(r.printing?.A4?.color, d.printing.A4.color) },
      A3: { bw: pos(r.printing?.A3?.bw, d.printing.A3.bw), color: pos(r.printing?.A3?.color, d.printing.A3.color) },
    },
    addons: {
      pageNum: pos(r.addons?.pageNum, d.addons.pageNum),
      frame: pos(r.addons?.frame, d.addons.frame),
      secret: pos(r.addons?.secret, d.addons.secret),
    },
    binding: {
      A4: {
        spiral: [
          pos(sp4[0], d.binding.A4.spiral[0]),
          pos(sp4[1], d.binding.A4.spiral[1]),
          pos(sp4[2], d.binding.A4.spiral[2]),
          pos(sp4[3], d.binding.A4.spiral[3]),
          pos(sp4[4], d.binding.A4.spiral[4]),
        ],
        tape: pos(r.binding?.A4?.tape, d.binding.A4.tape),
        thread: pos(r.binding?.A4?.thread, d.binding.A4.thread),
        thermal: pos(r.binding?.A4?.thermal, d.binding.A4.thermal),
      },
      A3: {
        spiral: [
          pos(sp3[0], d.binding.A3.spiral[0]),
          pos(sp3[1], d.binding.A3.spiral[1]),
          pos(sp3[2], d.binding.A3.spiral[2]),
        ],
        tape: pos(r.binding?.A3?.tape, d.binding.A3.tape),
        thread: pos(r.binding?.A3?.thread, d.binding.A3.thread),
        thermal: pos(r.binding?.A3?.thermal, d.binding.A3.thermal),
      },
    },
    plans: {
      A2: { bw: pos(r.plans?.A2?.bw, d.plans.A2.bw), color: pos(r.plans?.A2?.color, d.plans.A2.color) },
      A1: { bw: pos(r.plans?.A1?.bw, d.plans.A1.bw), color: pos(r.plans?.A1?.color, d.plans.A1.color) },
      A0: { bw: pos(r.plans?.A0?.bw, d.plans.A0.bw), color: pos(r.plans?.A0?.color, d.plans.A0.color) },
    },
    wide: {
      bannerPerSqm: pos(r.wide?.bannerPerSqm, d.wide.bannerPerSqm),
      stickerPerSqm: pos(r.wide?.stickerPerSqm, d.wide.stickerPerSqm),
      stickerCutPerSqm: pos(r.wide?.stickerCutPerSqm, d.wide.stickerCutPerSqm),
    },
    boards: {
      rollup_85x200: pos(r.boards?.rollup_85x200, d.boards.rollup_85x200),
      foam_50x70: pos(r.boards?.foam_50x70, d.boards.foam_50x70),
      foam_100x70: pos(r.boards?.foam_100x70, d.boards.foam_100x70),
    },
    cv: {
      digitalPrice: pos(r.cv?.digitalPrice, d.cv.digitalPrice),
      printPrice: pos(r.cv?.printPrice, d.cv.printPrice),
    },
    studio: {
      stickerSheet24: pos(r.studio?.stickerSheet24, d.studio.stickerSheet24),
      notebookCoverThermal: pos(r.studio?.notebookCoverThermal, d.studio.notebookCoverThermal),
      notebooks: {
        nb60: pos(r.studio?.notebooks?.nb60, d.studio.notebooks.nb60),
        nb100: pos(r.studio?.notebooks?.nb100, d.studio.notebooks.nb100),
        nb150: pos(r.studio?.notebooks?.nb150, d.studio.notebooks.nb150),
        nb200: pos(r.studio?.notebooks?.nb200, d.studio.notebooks.nb200),
      },
    },
    features: {
      enable_studio: r.features?.enable_studio !== false,
      enable_large: r.features?.enable_large !== false,
      enable_quotes: r.features?.enable_quotes !== false,
      enable_curricula: r.features?.enable_curricula !== false,
      enable_notes: r.features?.enable_notes !== false,
      enable_packages: r.features?.enable_packages !== false,
      enable_cv: r.features?.enable_cv !== false,
    },
  };
}

export const PRINT_RATES = DEFAULT_PRICING_CONFIG.printing;
export const PLAN_RATES = DEFAULT_PRICING_CONFIG.plans;
export const WIDE_RATES = DEFAULT_PRICING_CONFIG.wide;
export const STUDIO_RATES = DEFAULT_PRICING_CONFIG.studio;

export type PaperSize = 'A4' | 'A3';
export type PrintColor = 'bw' | 'color';
export type PrintSides = 'single' | 'double';
export type BindingId = 'spiral' | 'tape' | 'thread' | 'thermal' | 'none' | 'corner' | 'side';
export type BindingType = BindingId;

export function calculateBindingPerCopy(
  size: PaperSize,
  bindingId: BindingId,
  actualSheets: number,
  config: PricingConfig = DEFAULT_PRICING_CONFIG
): { status: 'ok' | 'manual' | 'unavailable'; pricePerCopy: number } {
  if (bindingId === 'none') return { status: 'ok', pricePerCopy: 0 };
  if (bindingId === 'thermal') {
    const rate = size === 'A4' ? config.binding.A4.thermal : config.binding.A3.thermal;
    return { status: 'ok', pricePerCopy: rate * Math.max(1, actualSheets) };
  }

  if (size === 'A4') {
    if (bindingId === 'corner') return actualSheets <= 50 ? { status: 'ok', pricePerCopy: 0 } : { status: 'unavailable', pricePerCopy: 0 };
    if (bindingId === 'side') return actualSheets <= 200 ? { status: 'ok', pricePerCopy: 0 } : { status: 'unavailable', pricePerCopy: 0 };
    if (bindingId === 'tape') return actualSheets <= 200 ? { status: 'ok', pricePerCopy: config.binding.A4.tape } : { status: 'manual', pricePerCopy: 0 };
    if (bindingId === 'thread') return actualSheets >= 300 && actualSheets <= 500 ? { status: 'ok', pricePerCopy: config.binding.A4.thread } : { status: 'manual', pricePerCopy: 0 };
    if (bindingId === 'spiral') {
      const sp = config.binding.A4.spiral;
      if (actualSheets <= 50) return { status: 'ok', pricePerCopy: sp[0] };
      if (actualSheets <= 100) return { status: 'ok', pricePerCopy: sp[1] };
      if (actualSheets <= 150) return { status: 'ok', pricePerCopy: sp[2] };
      if (actualSheets <= 200) return { status: 'ok', pricePerCopy: sp[3] };
      if (actualSheets <= 310) return { status: 'ok', pricePerCopy: sp[4] };
      return { status: 'manual', pricePerCopy: 0 };
    }
  } else {
    if (bindingId === 'tape') return { status: 'ok', pricePerCopy: config.binding.A3.tape };
    if (bindingId === 'thread') return actualSheets >= 301 && actualSheets <= 500 ? { status: 'ok', pricePerCopy: config.binding.A3.thread } : { status: 'manual', pricePerCopy: 0 };
    if (bindingId === 'spiral') {
      const sp = config.binding.A3.spiral;
      if (actualSheets <= 100) return { status: 'ok', pricePerCopy: sp[0] };
      if (actualSheets <= 200) return { status: 'ok', pricePerCopy: sp[1] };
      if (actualSheets <= 300) return { status: 'ok', pricePerCopy: sp[2] };
      return { status: 'manual', pricePerCopy: 0 };
    }
  }
  return { status: 'unavailable', pricePerCopy: 0 };
}

export function calculateStickerOrBanner(params: {
  kind: 'banner' | 'sticker';
  withCutting: boolean;
  widthCm: number;
  heightCm: number;
  qty: number;
  config?: PricingConfig;
}) {
  const cfg = params.config || DEFAULT_PRICING_CONFIG;
  const wM = params.widthCm / 100;
  const hM = params.heightCm / 100;
  const minDim = Math.min(wM, hM);
  const maxDim = Math.max(wM, hM);
  const rawArea = wM * hM;
  const billedArea = minDim <= 1 ? Math.max(1, maxDim) : Math.max(1, rawArea);
  const printRate = params.kind === 'banner' ? cfg.wide.bannerPerSqm : cfg.wide.stickerPerSqm;
  const cutRate = params.kind === 'sticker' && params.withCutting ? cfg.wide.stickerCutPerSqm : 0;
  const totalRatePerSqm = printRate + cutRate;
  const preVat = billedArea * totalRatePerSqm * Math.max(1, params.qty);
  return { rawArea, billedArea, totalRatePerSqm, preVat, incVat: preVat * (1 + VAT_RATE) };
}

export function calculatePrintItemPreVat(params: {
  size: PaperSize;
  color: PrintColor;
  sides: PrintSides;
  pages: number;
  slidesPerFace: 1 | 2 | 4;
  copies: number;
  binding: BindingId;
  addFrame?: boolean;
  addPageNum?: boolean;
  addSecret?: boolean;
  config?: PricingConfig;
}) {
  const cfg = params.config || DEFAULT_PRICING_CONFIG;
  const faces = Math.max(1, Math.ceil(Math.max(1, params.pages) / params.slidesPerFace));
  const actualSheets = params.sides === 'double' ? Math.ceil(faces / 2) : faces;
  const printPerCopy = cfg.printing[params.size][params.color] * faces;
  const bindEval = calculateBindingPerCopy(params.size, params.binding, actualSheets, cfg);
  const bindPerCopy = bindEval.status === 'ok' ? bindEval.pricePerCopy : 0;
  const copies = Math.max(1, params.copies);
  const addons =
    (params.addPageNum ? cfg.addons.pageNum : 0) +
    (params.addFrame ? cfg.addons.frame : 0) +
    (params.addSecret ? cfg.addons.secret : 0);
  const totalPreVat = Number(((printPerCopy + bindPerCopy) * copies + addons).toFixed(2));
  return { faces, actualSheets, printPerCopy, bindPerCopy, addons, totalPreVat };
}
