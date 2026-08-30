#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const APPLY = process.argv.includes('--apply');
const CATALOG_VERSION = 'packages-2026-05-24';

const SITE = {
  businessName: 'NotaryCincy',
  url: 'https://notarycincy.com',
  supportPhone: '+15134371915',
  brandColor: '#c8922a',
  accentColor: '#0c1a2e',
};

const PRODUCTS = [
  {
    key: 'loan_signing_mortgage_closings',
    name: 'Loan Signing Package',
    amountCents: 10000,
    description:
      'Certified signing agent for purchase, refinance, and HELOC closing packages across Cincinnati and Dayton.',
  },
  {
    key: 'general_notary_public',
    name: 'General Notarization Package',
    amountCents: 3500,
    description:
      'Mobile notarization for affidavits, powers of attorney, wills, medical directives, contracts, and other documents.',
  },
  {
    key: 'apostille_authentication',
    name: 'Estate and Legal Package',
    amountCents: 7500,
    description:
      'Estate and legal document package for wills, powers of attorney, medical directives, and related notarizations.',
  },
];

const ARCHIVED_PRODUCT_KEYS = ['mobile_notary_travel'];

function readDotEnv() {
  const path = resolve(process.cwd(), '.env');
  let content = '';
  try {
    content = readFileSync(path, 'utf8');
  } catch {
    return;
  }

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (process.env[key]) continue;
    process.env[key] = rawValue.replace(/^['"]|['"]$/g, '');
  }
}

function encodeParams(params, prefix) {
  const pairs = [];
  for (const [key, value] of Object.entries(params)) {
    const field = prefix ? `${prefix}[${key}]` : key;
    if (value === undefined || value === null) continue;
    if (typeof value === 'object' && !Array.isArray(value)) {
      pairs.push(...encodeParams(value, field));
    } else {
      pairs.push([field, String(value)]);
    }
  }
  return pairs;
}

async function stripeRequest(method, path, params, options = {}) {
  const body = params ? new URLSearchParams(encodeParams(params)) : undefined;
  const headers = {
    Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
  };

  if (body) headers['Content-Type'] = 'application/x-www-form-urlencoded';
  if (options.idempotencyKey) headers['Idempotency-Key'] = options.idempotencyKey;

  const response = await fetch(`https://api.stripe.com${path}`, {
    method,
    headers,
    body,
  });

  const data = await response.json();
  if (!response.ok) {
    const message = data?.error?.message || `${method} ${path} failed`;
    const error = new Error(message);
    error.status = response.status;
    error.code = data?.error?.code;
    error.type = data?.error?.type;
    throw error;
  }

  return data;
}

async function listProducts() {
  const products = [];
  let startingAfter;

  do {
    const query = new URLSearchParams({ limit: '100' });
    if (startingAfter) query.set('starting_after', startingAfter);
    const page = await stripeRequest('GET', `/v1/products?${query.toString()}`);
    products.push(...page.data);
    startingAfter = page.has_more ? page.data.at(-1)?.id : undefined;
  } while (startingAfter);

  return products;
}

async function upsertProduct(existingProducts, product) {
  const existing = existingProducts.find(
    (candidate) => candidate.metadata?.notarycincy_key === product.key,
  );

  const params = {
    name: product.name,
    description: product.description,
    active: true,
    metadata: {
      notarycincy_key: product.key,
      source: 'notarycincy_website',
      service_area: 'Cincinnati and Dayton metro',
    },
  };

  if (!APPLY) {
    return {
      action: existing ? 'would update' : 'would create',
      id: existing?.id || '(new)',
      name: product.name,
      price: `$${(product.amountCents / 100).toFixed(2)}`,
    };
  }

  if (existing) {
    const updated = await stripeRequest('POST', `/v1/products/${existing.id}`, params, {
      idempotencyKey: `notarycincy-product-update-${CATALOG_VERSION}-${product.key}`,
    });
    return { action: 'updated', id: updated.id, name: updated.name, product: updated };
  }

  const created = await stripeRequest('POST', '/v1/products', params, {
    idempotencyKey: `notarycincy-product-create-${CATALOG_VERSION}-${product.key}`,
  });
  return { action: 'created', id: created.id, name: created.name, product: created };
}

async function listPricesForProduct(productId) {
  const prices = [];
  let startingAfter;

  do {
    const query = new URLSearchParams({
      product: productId,
      limit: '100',
    });
    if (startingAfter) query.set('starting_after', startingAfter);
    const page = await stripeRequest('GET', `/v1/prices?${query.toString()}`);
    prices.push(...page.data);
    startingAfter = page.has_more ? page.data.at(-1)?.id : undefined;
  } while (startingAfter);

  return prices;
}

async function upsertPrice(product) {
  if (!APPLY) {
    return {
      action: 'would create/update',
      product: product.name,
      price: `$${(product.amountCents / 100).toFixed(2)}`,
    };
  }

  const prices = await listPricesForProduct(product.id);
  const existing = prices.find(
    (price) =>
      price.active &&
      price.currency === 'usd' &&
      price.unit_amount === product.amountCents &&
      price.type === 'one_time',
  );

  const price =
    existing ||
    (await stripeRequest(
      'POST',
      '/v1/prices',
      {
        product: product.id,
        currency: 'usd',
        unit_amount: product.amountCents,
        nickname: product.name,
        lookup_key: `notarycincy_${product.key}`,
        metadata: {
          notarycincy_key: product.key,
          source: 'notarycincy_catalog',
        },
      },
      {
        idempotencyKey: `notarycincy-price-create-${product.key}-${product.amountCents}`,
      },
    ));

  if (product.default_price !== price.id) {
    await stripeRequest('POST', `/v1/products/${product.id}`, { default_price: price.id }, {
      idempotencyKey: `notarycincy-product-default-price-${product.key}-${price.id}`,
    });
  }

  return {
    action: existing ? 'already existed' : 'created',
    product: product.name,
    priceId: price.id,
    price: `$${(price.unit_amount / 100).toFixed(2)}`,
  };
}

async function archiveProduct(existingProducts, key) {
  const existing = existingProducts.find(
    (candidate) => candidate.metadata?.notarycincy_key === key && candidate.active,
  );

  if (!existing) {
    return {
      action: 'not found or already archived',
      id: '(none)',
      name: key,
    };
  }

  if (!APPLY) {
    return {
      action: 'would archive',
      id: existing.id,
      name: existing.name,
    };
  }

  const archived = await stripeRequest(
    'POST',
    `/v1/products/${existing.id}`,
    { active: false },
    { idempotencyKey: `notarycincy-product-archive-${key}` },
  );

  return {
    action: 'archived',
    id: archived.id,
    name: archived.name,
  };
}

async function updateBranding(account) {
  const params = {
    business_profile: {
      name: SITE.businessName,
      url: SITE.url,
      support_phone: SITE.supportPhone,
      support_url: SITE.url,
      product_description:
        'Mobile notary public serving Cincinnati and Dayton for loan signings, general notarizations, and apostilles.',
    },
    settings: {
      branding: {
        primary_color: SITE.brandColor,
        secondary_color: SITE.accentColor,
      },
      dashboard: {
        display_name: SITE.businessName,
      },
    },
  };

  if (!APPLY) {
    return {
      action: 'would update',
      account: account.id,
      branding: `${SITE.brandColor} / ${SITE.accentColor}`,
    };
  }

  try {
    const updated = await stripeRequest('POST', `/v1/accounts/${account.id}`, params, {
      idempotencyKey: 'notarycincy-account-branding',
    });
    return {
      action: 'updated',
      account: updated.id,
      branding: `${SITE.brandColor} / ${SITE.accentColor}`,
    };
  } catch (error) {
    return {
      action: 'skipped',
      account: account.id,
      reason:
        'Stripe did not allow this key to update account branding through the Accounts API. Use Dashboard > Settings > Branding.',
      detail: error.message,
    };
  }
}

async function main() {
  readDotEnv();

  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Missing STRIPE_SECRET_KEY in .env or the shell environment.');
  }

  if (!/^sk_(test|live)_/.test(process.env.STRIPE_SECRET_KEY)) {
    throw new Error('STRIPE_SECRET_KEY does not look like a Stripe secret key.');
  }

  const mode = process.env.STRIPE_SECRET_KEY.startsWith('sk_live_') ? 'live' : 'test';
  console.log(`Stripe mode: ${mode}`);
  console.log(APPLY ? 'Applying changes...' : 'Dry run only. Re-run with --apply to create/update.');

  const account = await stripeRequest('GET', '/v1/account');
  console.log(`Account: ${account.id}${account.email ? ` (${account.email})` : ''}`);

  const existingProducts = await listProducts();
  const productResults = [];
  const priceResults = [];
  for (const product of PRODUCTS) {
    const result = await upsertProduct(existingProducts, product);
    productResults.push({
      action: result.action,
      id: result.id,
      name: result.name,
      price: result.price || `$${(product.amountCents / 100).toFixed(2)}`,
    });

    const stripeProduct = result.product
      ? {
          ...result.product,
          key: product.key,
          amountCents: product.amountCents,
          name: product.name,
        }
      : {
          ...product,
          id: result.id,
          default_price: existingProducts.find(
            (candidate) => candidate.metadata?.notarycincy_key === product.key,
          )?.default_price,
        };
    priceResults.push(await upsertPrice(stripeProduct));
  }

  console.log('\nProducts:');
  console.table(productResults);
  console.log('\nPrices:');
  console.table(priceResults);

  const archiveResults = [];
  for (const key of ARCHIVED_PRODUCT_KEYS) {
    archiveResults.push(await archiveProduct(existingProducts, key));
  }

  console.log('\nArchived products:');
  console.table(archiveResults);

  const branding = await updateBranding(account);
  console.table([branding]);

  console.log('\nInvoice setup notes:');
  console.log('- Use these products as invoice line items in Stripe.');
  console.log('- Create/send invoices with collection_method=send_invoice and auto_advance=true so Stripe can use your reminder settings.');
  console.log('- Configure reminder timing in Dashboard > Settings > Billing > Subscriptions and emails > Manage invoices sent to customers.');
  console.log('- Set invoice memo/footer in Dashboard > Settings > Billing > Invoices.');
}

main().catch((error) => {
  console.error(`Setup failed: ${error.message}`);
  process.exitCode = 1;
});
