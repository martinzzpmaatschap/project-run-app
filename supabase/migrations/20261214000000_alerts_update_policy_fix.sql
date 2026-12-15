-- Voorstel: brede UPDATE-policies op alerts vervangen door een eigenaar-policy.
-- Verifieren verloopt voortaan via de functie public.verify_alert.
-- NIET toepassen op Supabase zonder GO.

DROP POLICY IF EXISTS "Authenticated users can update verifications" ON public.alerts;
DROP POLICY IF EXISTS "Users can update their own alerts" ON public.alerts;
CREATE POLICY "Users can update their own alerts"
  ON public.alerts
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.verify_alert(p_alert_id bigint, p_increment boolean DEFAULT true)
RETURNS public.alerts
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  r public.alerts;
BEGIN
  UPDATE public.alerts
     SET verifications = CASE WHEN p_increment THEN verifications + 1 ELSE GREATEST(0, verifications - 1) END,
         total_verifications = total_verifications + 1,
         confidence = ROUND(100.0 * (CASE WHEN p_increment THEN verifications + 1 ELSE GREATEST(0, verifications - 1) END) / (total_verifications + 1))
   WHERE id = p_alert_id
   RETURNING * INTO r;
  RETURN r;
END;
$$;

REVOKE ALL ON FUNCTION public.verify_alert(bigint, boolean) FROM public;
GRANT EXECUTE ON FUNCTION public.verify_alert(bigint, boolean) TO authenticated;
