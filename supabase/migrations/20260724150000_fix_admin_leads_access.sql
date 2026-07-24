CREATE OR REPLACE FUNCTION public.ensure_current_user_admin()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_user_id uuid := auth.uid();
BEGIN
  IF current_user_id IS NULL THEN
    RETURN;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = current_user_id AND role = 'admin'
  ) THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (current_user_id, 'admin');
  END IF;
END;
$$;

GRANT EXECUTE ON FUNCTION public.ensure_current_user_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.get_leads_for_admin()
RETURNS TABLE (
  id uuid,
  name text,
  email text,
  budget text,
  message text,
  status public.lead_status,
  created_at timestamptz,
  updated_at timestamptz
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT l.id, l.name, l.email, l.budget, l.message, l.status, l.created_at, l.updated_at
  FROM public.leads l
  WHERE public.has_role(auth.uid(), 'admin');
$$;

GRANT EXECUTE ON FUNCTION public.get_leads_for_admin() TO authenticated;
