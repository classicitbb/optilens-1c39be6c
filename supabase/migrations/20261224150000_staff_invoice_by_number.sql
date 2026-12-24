-- Allow the staff-only exact invoice lookup in the existing transient gateway.
ALTER TABLE public.live_data_gateway_requests DROP CONSTRAINT IF EXISTS live_data_gateway_requests_operation_check;
ALTER TABLE public.live_data_gateway_requests ADD CONSTRAINT live_data_gateway_requests_operation_check
  CHECK (operation = ANY (ARRAY[
    'innovations.customer_account', 'innovations.customer_statement', 'innovations.customer_invoice',
    'innovations.customer_rx_order_status', 'innovations.customer_orders', 'optilens.customer_deliveries',
    'innovations.all_orders', 'optilens.all_deliveries', 'innovations.staff_invoice_by_number'
  ]));
ALTER TABLE public.live_data_gateway_requests DROP CONSTRAINT IF EXISTS live_data_gateway_requests_customer_scope_check;
ALTER TABLE public.live_data_gateway_requests ADD CONSTRAINT live_data_gateway_requests_customer_scope_check
  CHECK ((website_customer_id IS NULL) = (operation IN ('innovations.all_orders', 'optilens.all_deliveries', 'innovations.staff_invoice_by_number')));
