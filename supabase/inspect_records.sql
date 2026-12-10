SELECT c.item->>'id' AS customer_id, c.item->>'name' AS customer_name
FROM public.coldvault_practice_accounts w
CROSS JOIN LATERAL jsonb_array_elements(w.data->'customers') c(item)
WHERE w.email = 'your-email@example.com';

SELECT b.item->>'id' AS booking_id, c.item->>'name' AS customer_name,
       b.item->>'product' AS product, b.item->>'quantity' AS booked_kg,
       b.item->>'status' AS status
FROM public.coldvault_practice_accounts w
CROSS JOIN LATERAL jsonb_array_elements(w.data->'bookings') b(item)
LEFT JOIN LATERAL jsonb_array_elements(w.data->'customers') c(item)
  ON c.item->>'id' = b.item->>'customer'
WHERE w.email = 'your-email@example.com';
