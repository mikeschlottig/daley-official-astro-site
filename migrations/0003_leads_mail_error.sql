-- Delivery failures for a lead.
-- NULL = every alert and the confirmation were accepted by Email Sending.
ALTER TABLE leads ADD COLUMN mail_error TEXT;
