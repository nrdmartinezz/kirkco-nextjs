import { parseOptionalUsAddress, parseRequiredUsAddress, type UsAddress } from '@/lib/us-address';

export const rmaShippingMethods = ['Ground', '2nd Day', 'Next Day', 'Customer pickup', 'Carrier account'] as const;

export type RmaShippingMethod = (typeof rmaShippingMethods)[number];

export type RmaPayload = {
  company: string;
  billing: UsAddress;
  shipTo: UsAddress | null;
  po: string;
  distributor: string;
  model: string;
  serial: string;
  quantity: number;
  purchased: string;
  accessories: string;
  drained: boolean;
  warrantyClaim: boolean;
  shippingMethod: RmaShippingMethod;
  authorization: true;
  signature: string;
  printedName: string;
  date: string;
};

function text(record: Record<string, unknown>, key: string, max: number) {
  const value = record[key];
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function isShippingMethod(value: string): value is RmaShippingMethod {
  return rmaShippingMethods.some((method) => method === value);
}

export function parseRmaPayload(value: unknown): { ok: true; payload: RmaPayload } | { ok: false; message: string } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ok: false, message: 'Check the RMA request and try again.' };
  }

  const record = value as Record<string, unknown>;
  const company = text(record, 'company', 200);
  const model = text(record, 'model', 120);
  const serial = text(record, 'serial', 120);
  const quantityText = text(record, 'quantity', 10);
  const quantity = Number(quantityText);
  const shippingMethod = text(record, 'shippingMethod', 40);
  const signature = text(record, 'signature', 200);
  const printedName = text(record, 'printedName', 200);
  const date = text(record, 'date', 10);

  if (!company || !model || !serial || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    return { ok: false, message: 'Check the contact and unit details.' };
  }
  if (!isShippingMethod(shippingMethod)) {
    return { ok: false, message: 'Choose a return shipping method.' };
  }
  if (record.authorization !== true) {
    return { ok: false, message: 'Authorization is required before Kirkco can evaluate the unit.' };
  }
  if (!signature || !printedName || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, message: 'Enter your signature, printed name, and date.' };
  }

  const billing = parseRequiredUsAddress(record.billing);
  if (!billing.ok) return { ok: false, message: 'Enter a complete US billing address.' };
  const shipTo = parseOptionalUsAddress(record.shipTo);
  if (shipTo.ok === false) return { ok: false, message: shipTo.message };

  return {
    ok: true,
    payload: {
      company,
      billing: billing.address,
      shipTo: shipTo.address,
      po: text(record, 'po', 80),
      distributor: text(record, 'distributor', 200),
      model,
      serial,
      quantity,
      purchased: text(record, 'purchased', 10),
      accessories: text(record, 'accessories', 500),
      drained: record.drained === true,
      warrantyClaim: record.warrantyClaim === true,
      shippingMethod,
      authorization: true,
      signature,
      printedName,
      date,
    },
  };
}

export function formatRmaAddress(address: UsAddress | null) {
  if (!address) return 'Same as billing';
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}
