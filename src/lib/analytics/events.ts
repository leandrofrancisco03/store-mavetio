export const eventNames = ['view_item_list', 'select_item', 'view_item', 'begin_checkout', 'outbound_checkout_click', 'product_cta_click', 'tool_used', 'resource_download', 'search', 'article_cta_click'] as const;
export type EventName = typeof eventNames[number];
export type EventData = { product_id?: string; product_name?: string; price?: number; currency?: string; category?: string; placement?: string; article_slug?: string; tool_id?: string; result_count?: number; resource_id?: string; items?: { item_id: string; item_name?: string; price?: number; item_category?: string }[] };
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; mavetioTrack?: (name: EventName, data?: EventData) => void } }
export function track(name: EventName, data: EventData = {}) { window.mavetioTrack?.(name, data); }
export function safeEvent(data: EventData) {
  const result: Record<string, unknown> = {};
  for (const key of ['product_id', 'product_name', 'price', 'currency', 'category', 'placement', 'article_slug', 'tool_id', 'result_count', 'resource_id'] as const) {
    const value = data[key];
    if (typeof value === 'number' && Number.isFinite(value)) result[key] = value;
    else if (typeof value === 'string' && value.length < 120 && !/[@?]|\d{7,}/.test(value)) result[key] = value;
  }
  if (result.product_id) result.items = [{ item_id: result.product_id, item_name: result.product_name, price: result.price, item_category: result.category }];
  else if(data.items) result.items=data.items.slice(0,50).flatMap(item=>{
    const clean=safeEvent({product_id:item.item_id,product_name:item.item_name,price:item.price,category:item.item_category});
    return (clean.items as Record<string,unknown>[]|undefined)||[];
  });
  if (typeof result.price === 'number') result.value = result.price;
  return result;
}
