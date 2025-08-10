import type {
  ShopifyProduct,
  ShopifyCollection,
  ShopifyCart,
  ShopifyCustomer,
  ShopifyCustomerAddress,
  ShopifyOrder,
  ShopifyOrderLineItem,
  ShopifyShop,
  ShopifyFulfillment,
  ShopifyFulfillmentLineItem,
} from './types'

import type {
  Product,
  Collection,
  Cart,
  Customer,
  CustomerAddress,
  Order,
  OrderLineItem,
  Shop,
  Fulfillment,
  FulfillmentLineItem,
} from '@/backend/model'

// Mapper functions to transform GraphQL types to model types
export const mappers = {
  toProduct: (shopifyProduct: ShopifyProduct): Product => ({
    id: shopifyProduct.id as Product['id'],
    title: shopifyProduct.title,
    handle: shopifyProduct.handle,
    description: shopifyProduct.description,
    descriptionHtml: shopifyProduct.descriptionHtml,
    availableForSale: shopifyProduct.availableForSale,
    productType: shopifyProduct.productType,
    tags: shopifyProduct.tags,
    createdAt: shopifyProduct.createdAt,
    updatedAt: shopifyProduct.updatedAt,
    publishedAt: shopifyProduct.publishedAt,
    vendor: shopifyProduct.vendor,
    onlineStoreUrl: shopifyProduct.onlineStoreUrl,
    totalInventory: null, // Default value since not available in Storefront API
    tracksInventory: true, // Default value since not available in Storefront API
    status: 'ACTIVE', // Default value since not available in Storefront API
    images: shopifyProduct.images.edges.map((edge) => ({
      id: edge.node.id,
      url: edge.node.url,
      altText: edge.node.altText,
      width: edge.node.width,
      height: edge.node.height,
    })),
    variants: shopifyProduct.variants.edges.map((edge) => ({
      id: edge.node.id,
      title: edge.node.title,
      sku: edge.node.sku,
      availableForSale: edge.node.availableForSale,
      price: {
        amount: edge.node.price.amount,
        currencyCode: edge.node.price.currencyCode,
      },
      compareAtPrice: edge.node.compareAtPrice ? {
        amount: edge.node.compareAtPrice.amount,
        currencyCode: edge.node.compareAtPrice.currencyCode,
      } : null,
      selectedOptions: edge.node.selectedOptions.map((option) => ({
        name: option.name,
        value: option.value,
      })),
    })),
  }),

  toCollection: (shopifyCollection: ShopifyCollection): Collection => ({
    id: shopifyCollection.id as Collection['id'],
    title: shopifyCollection.title,
    handle: shopifyCollection.handle,
    description: shopifyCollection.description,
    descriptionHtml: shopifyCollection.descriptionHtml,
    updatedAt: shopifyCollection.updatedAt,
    image: shopifyCollection.image ? {
      id: shopifyCollection.image.id,
      url: shopifyCollection.image.url,
      altText: shopifyCollection.image.altText,
      width: shopifyCollection.image.width,
      height: shopifyCollection.image.height,
    } : null,
  }),

  toCart: (shopifyCart: ShopifyCart): Cart => ({
    id: shopifyCart.id as Cart['id'],
    checkoutUrl: shopifyCart.checkoutUrl,
    createdAt: shopifyCart.createdAt,
    updatedAt: shopifyCart.updatedAt,
    note: shopifyCart.note,
    totalQuantity: shopifyCart.totalQuantity,
    cost: {
      subtotalAmount: {
        amount: shopifyCart.cost.subtotalAmount.amount,
        currencyCode: shopifyCart.cost.subtotalAmount.currencyCode,
      },
      totalAmount: {
        amount: shopifyCart.cost.totalAmount.amount,
        currencyCode: shopifyCart.cost.totalAmount.currencyCode,
      },
      totalTaxAmount: shopifyCart.cost.totalTaxAmount ? {
        amount: shopifyCart.cost.totalTaxAmount.amount,
        currencyCode: shopifyCart.cost.totalTaxAmount.currencyCode,
      } : null,
    },
    lines: shopifyCart.lines.edges.map((edge) => ({
      id: edge.node.id,
      quantity: edge.node.quantity,
      cost: {
        subtotalAmount: {
          amount: edge.node.cost.subtotalAmount.amount,
          currencyCode: edge.node.cost.subtotalAmount.currencyCode,
        },
        totalAmount: {
          amount: edge.node.cost.totalAmount.amount,
          currencyCode: edge.node.cost.totalAmount.currencyCode,
        },
      },
      merchandise: {
        id: edge.node.merchandise.id,
        title: edge.node.merchandise.title,
        handle: edge.node.merchandise.handle,
        image: edge.node.merchandise.image ? {
          id: edge.node.merchandise.image.id,
          url: edge.node.merchandise.image.url,
          altText: edge.node.merchandise.image.altText,
          width: edge.node.merchandise.image.width,
          height: edge.node.merchandise.image.height,
        } : null,
        product: {
          id: edge.node.merchandise.product.id,
          title: edge.node.merchandise.product.title,
          handle: edge.node.merchandise.product.handle,
          vendor: edge.node.merchandise.product.vendor,
        },
      },
      attributes: edge.node.attributes.map((attr) => ({
        key: attr.key,
        value: attr.value,
      })),
    })),
    buyerIdentity: shopifyCart.buyerIdentity ? {
      countryCode: shopifyCart.buyerIdentity.countryCode,
      customer: shopifyCart.buyerIdentity.customer ? {
        id: shopifyCart.buyerIdentity.customer.id,
        email: shopifyCart.buyerIdentity.customer.email,
        firstName: shopifyCart.buyerIdentity.customer.firstName,
        lastName: shopifyCart.buyerIdentity.customer.lastName,
        phone: shopifyCart.buyerIdentity.customer.phone,
      } : null,
      email: shopifyCart.buyerIdentity.email,
      phone: shopifyCart.buyerIdentity.phone,
    } : null,
  }),

  toCustomer: (shopifyCustomer: ShopifyCustomer): Customer => ({
    id: shopifyCustomer.id as Customer['id'],
    email: shopifyCustomer.email,
    firstName: shopifyCustomer.firstName,
    lastName: shopifyCustomer.lastName,
    phone: shopifyCustomer.phone,
    acceptsMarketing: shopifyCustomer.acceptsMarketing,
    createdAt: shopifyCustomer.createdAt,
    updatedAt: shopifyCustomer.updatedAt,
    defaultAddress: shopifyCustomer.defaultAddress ? mappers.toCustomerAddress(shopifyCustomer.defaultAddress) : null,
    addresses: shopifyCustomer.addresses.map(mappers.toCustomerAddress),
    orders: [], // Orders would be populated separately to avoid circular references
    tags: shopifyCustomer.tags,
    note: shopifyCustomer.note,
    acceptsMarketingUpdatedAt: shopifyCustomer.acceptsMarketingUpdatedAt,
    emailMarketingConsent: shopifyCustomer.emailMarketingConsent ? {
      marketingState: shopifyCustomer.emailMarketingConsent.marketingState,
      marketingOptInLevel: shopifyCustomer.emailMarketingConsent.marketingOptInLevel,
    } : null,
  }),

  toCustomerAddress: (shopifyAddress: ShopifyCustomerAddress): CustomerAddress => ({
    id: shopifyAddress.id,
    firstName: shopifyAddress.firstName,
    lastName: shopifyAddress.lastName,
    company: shopifyAddress.company,
    address1: shopifyAddress.address1,
    address2: shopifyAddress.address2,
    city: shopifyAddress.city,
    province: shopifyAddress.province,
    country: shopifyAddress.country,
    zip: shopifyAddress.zip,
    phone: shopifyAddress.phone,
  }),

  toOrder: (shopifyOrder: ShopifyOrder): Order => ({
    id: shopifyOrder.id as Order['id'],
    name: shopifyOrder.name,
    email: shopifyOrder.email,
    phone: shopifyOrder.phone,
    createdAt: shopifyOrder.createdAt,
    updatedAt: shopifyOrder.updatedAt,
    processedAt: shopifyOrder.processedAt,
    cancelledAt: shopifyOrder.cancelledAt,
    cancelReason: shopifyOrder.cancelReason,
    edited: shopifyOrder.edited,
    totalPriceSet: {
      shopMoney: {
        amount: shopifyOrder.totalPriceSet.shopMoney.amount,
        currencyCode: shopifyOrder.totalPriceSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.totalPriceSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.totalPriceSet.presentmentMoney.currencyCode,
      },
    },
    subtotalPriceSet: {
      shopMoney: {
        amount: shopifyOrder.subtotalPriceSet.shopMoney.amount,
        currencyCode: shopifyOrder.subtotalPriceSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.subtotalPriceSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.subtotalPriceSet.presentmentMoney.currencyCode,
      },
    },
    totalTaxSet: {
      shopMoney: {
        amount: shopifyOrder.totalTaxSet.shopMoney.amount,
        currencyCode: shopifyOrder.totalTaxSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.totalTaxSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.totalTaxSet.presentmentMoney.currencyCode,
      },
    },
    totalShippingPriceSet: {
      shopMoney: {
        amount: shopifyOrder.totalShippingPriceSet.shopMoney.amount,
        currencyCode: shopifyOrder.totalShippingPriceSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.totalShippingPriceSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.totalShippingPriceSet.presentmentMoney.currencyCode,
      },
    },
    currentTotalPriceSet: {
      shopMoney: {
        amount: shopifyOrder.currentTotalPriceSet.shopMoney.amount,
        currencyCode: shopifyOrder.currentTotalPriceSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.currentTotalPriceSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.currentTotalPriceSet.presentmentMoney.currencyCode,
      },
    },
    currentSubtotalPriceSet: {
      shopMoney: {
        amount: shopifyOrder.currentSubtotalPriceSet.shopMoney.amount,
        currencyCode: shopifyOrder.currentSubtotalPriceSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.currentSubtotalPriceSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.currentSubtotalPriceSet.presentmentMoney.currencyCode,
      },
    },
    currentTotalTaxSet: {
      shopMoney: {
        amount: shopifyOrder.currentTotalTaxSet.shopMoney.amount,
        currencyCode: shopifyOrder.currentTotalTaxSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.currentTotalTaxSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.currentTotalTaxSet.presentmentMoney.currencyCode,
      },
    },
    currentTotalShippingPriceSet: {
      shopMoney: {
        amount: shopifyOrder.currentTotalShippingPriceSet.shopMoney.amount,
        currencyCode: shopifyOrder.currentTotalShippingPriceSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyOrder.currentTotalShippingPriceSet.presentmentMoney.amount,
        currencyCode: shopifyOrder.currentTotalShippingPriceSet.presentmentMoney.currencyCode,
      },
    },
    customerLocale: shopifyOrder.customerLocale,
    lineItems: shopifyOrder.lineItems.edges.map((edge) => mappers.toOrderLineItem(edge.node)),
    shippingAddress: shopifyOrder.shippingAddress ? mappers.toCustomerAddress(shopifyOrder.shippingAddress) : null,
    billingAddress: shopifyOrder.billingAddress ? mappers.toCustomerAddress(shopifyOrder.billingAddress) : null,
    fulfillments: [], // Fulfillments would be populated separately
    customer: null, // Customer would be populated separately to avoid circular references
    tags: shopifyOrder.tags,
    note: shopifyOrder.note,
    test: shopifyOrder.test,
    financialStatus: shopifyOrder.financialStatus,
    fulfillmentStatus: shopifyOrder.fulfillmentStatus,
    displayFinancialStatus: shopifyOrder.displayFinancialStatus,
    displayFulfillmentStatus: shopifyOrder.displayFulfillmentStatus,
  }),

  toOrderLineItem: (shopifyLineItem: ShopifyOrderLineItem): OrderLineItem => ({
    id: shopifyLineItem.id,
    quantity: shopifyLineItem.quantity,
    title: shopifyLineItem.title,
    variant: shopifyLineItem.variant ? {
      id: shopifyLineItem.variant.id,
      title: shopifyLineItem.variant.title,
      sku: shopifyLineItem.variant.sku,
      price: {
        amount: shopifyLineItem.variant.price.amount,
        currencyCode: shopifyLineItem.variant.price.currencyCode,
      },
      image: shopifyLineItem.variant.image ? {
        id: shopifyLineItem.variant.image.id,
        url: shopifyLineItem.variant.image.url,
        altText: shopifyLineItem.variant.image.altText,
        width: shopifyLineItem.variant.image.width,
        height: shopifyLineItem.variant.image.height,
      } : null,
    } : null,
    originalTotalSet: {
      shopMoney: {
        amount: shopifyLineItem.originalTotalSet.shopMoney.amount,
        currencyCode: shopifyLineItem.originalTotalSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyLineItem.originalTotalSet.presentmentMoney.amount,
        currencyCode: shopifyLineItem.originalTotalSet.presentmentMoney.currencyCode,
      },
    },
    discountedTotalSet: {
      shopMoney: {
        amount: shopifyLineItem.discountedTotalSet.shopMoney.amount,
        currencyCode: shopifyLineItem.discountedTotalSet.shopMoney.currencyCode,
      },
      presentmentMoney: {
        amount: shopifyLineItem.discountedTotalSet.presentmentMoney.amount,
        currencyCode: shopifyLineItem.discountedTotalSet.presentmentMoney.currencyCode,
      },
    },
  }),

  toShop: (shopifyShop: ShopifyShop): Shop => ({
    id: 'livebooxi' as Shop['id'], // Shop doesn't have an ID in GraphQL, so we provide a default
    name: shopifyShop.name,
    description: shopifyShop.description,
    primaryDomain: {
      url: shopifyShop.primaryDomain.url,
      host: shopifyShop.primaryDomain.host,
    },
    currencyCode: shopifyShop.currencyCode,
    moneyFormat: shopifyShop.moneyFormat,
    weightUnit: 'KILOGRAMS', // Default value since not available in GraphQL
    shipsToCountries: [], // Default value since not available in GraphQL
    availableStorefronts: [], // Default value since not available in GraphQL
    privacyPolicy: null, // Default value since not available in GraphQL
    refundPolicy: null, // Default value since not available in GraphQL
    shippingPolicy: null, // Default value since not available in GraphQL
    subscriptionPolicy: null, // Default value since not available in GraphQL
    termsOfService: null, // Default value since not available in GraphQL
  }),

  toFulfillment: (shopifyFulfillment: ShopifyFulfillment): Fulfillment => ({
    id: shopifyFulfillment.id as Fulfillment['id'],
    status: shopifyFulfillment.status,
    trackingCompany: shopifyFulfillment.trackingCompany,
    trackingNumbers: shopifyFulfillment.trackingNumbers,
    trackingUrls: shopifyFulfillment.trackingUrls,
    receipt: shopifyFulfillment.receipt,
    createdAt: shopifyFulfillment.createdAt,
    updatedAt: shopifyFulfillment.updatedAt,
    estimatedDeliveryAt: shopifyFulfillment.estimatedDeliveryAt,
    deliveredAt: shopifyFulfillment.deliveredAt,
    lineItems: shopifyFulfillment.lineItems.map((item): FulfillmentLineItem => ({
      id: item.id,
      quantity: item.quantity,
      lineItem: mappers.toOrderLineItem(item.lineItem),
    })),
  }),
}
  