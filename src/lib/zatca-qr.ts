// ============================================================================
// مولّد رمز الاستجابة السريعة (QR) المتوافق مع هيئة الزكاة والضريبة والجمارك ZATCA
// (TLV Base64 Encoding: Tag 1..5)
// ============================================================================

function encodeTlv(tag: number, value: string): Buffer {
  const valBuf = Buffer.from(value, 'utf8');
  return Buffer.concat([Buffer.from([tag, valBuf.length]), valBuf]);
}

export function generateZatcaQrBase64(params: {
  sellerName: string;
  vatNumber: string;
  timestampIso: string;
  totalIncVat: number;
  vatAmount: number;
}): string {
  const payload = Buffer.concat([
    encodeTlv(1, params.sellerName),
    encodeTlv(2, params.vatNumber),
    encodeTlv(3, params.timestampIso),
    encodeTlv(4, params.totalIncVat.toFixed(2)),
    encodeTlv(5, params.vatAmount.toFixed(2)),
  ]);
  return payload.toString('base64');
}
