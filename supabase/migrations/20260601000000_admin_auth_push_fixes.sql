-- =================================================================
-- ADMIN AUTH + PUSH NOTIFICATION FIXES
--
-- 1. admin_login        — replaced with bcrypt comparison
-- 2. admin_change_password — new dedicated RPC (stateless token)
-- 3. admin_push_tokens  — new table for admin device tokens
-- 4. save_admin_push_token — upserts Expo token for an admin
--
-- Token format (stateless): admin_{admin_uuid}_{epoch_seconds}
-- Validation: extract UUID with split_part, verify admin is active.
-- =================================================================

-- Require pgcrypto (already enabled on this project)
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- -----------------------------------------------------------------
-- 1. admin_login — bcrypt comparison, stateless token
-- -----------------------------------------------------------------
CREATE OR REPLACE FUNCTION admin_login(p_username text, p_password text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_admin  admins%ROWTYPE;
  v_token  text;
BEGIN
  SELECT * INTO v_admin
  FROM admins
  WHERE username = p_username AND is_active = true;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'message', 'Invalid credentials');
  END IF;

  -- Bcrypt comparison: extensions.crypt(input, stored_hash) = stored_hash
  IF v_admin.password_hash IS NULL OR
     v_admin.password_hash <> extensions.crypt(p_password, v_admin.password_hash) THEN
    RETURN jsonb_build_object('success', false, 'message', 'Invalid credentials');
  END IF;

  -- Stateless token: admin_{uuid}_{epoch_seconds}
  v_token := 'admin_' || v_admin.id::text || '_' || extract(epoch from now())::bigint::text;

  RETURN jsonb_build_object(
    'success', true,
    'token',   v_token,
    'admin', jsonb_build_object(
      'id',          v_admin.id,
      'username',    v_admin.username,
      'admin_role',  v_admin.admin_role,
      'permissions', v_admin.permissions
    )
  );
END;
$$;

-- -----------------------------------------------------------------
-- 2. admin_change_password — validate token, bcrypt verify + update
-- -----------------------------------------------------------------
CREATE OR REPLACE FUNCTION admin_change_password(
  p_admin_token      text,
  p_current_password text,
  p_new_password     text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_admin_id uuid;
  v_stored   text;
BEGIN
  -- Validate stateless token structure
  IF p_admin_token IS NULL OR p_admin_token NOT LIKE 'admin_%' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  BEGIN
    v_admin_id := split_part(p_admin_token, '_', 2)::uuid;
  EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END;

  -- Fetch admin and stored hash
  SELECT password_hash INTO v_stored
  FROM admins
  WHERE id = v_admin_id AND is_active = true;

  IF v_stored IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  -- Verify current password with bcrypt
  IF v_stored <> extensions.crypt(p_current_password, v_stored) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Current password is incorrect');
  END IF;

  IF length(p_new_password) < 8 THEN
    RETURN jsonb_build_object('success', false, 'error', 'New password must be at least 8 characters');
  END IF;

  -- Store new bcrypt hash
  UPDATE admins
  SET password_hash = extensions.crypt(p_new_password, extensions.gen_salt('bf'))
  WHERE id = v_admin_id;

  RETURN jsonb_build_object('success', true);
END;
$$;

-- -----------------------------------------------------------------
-- 3. admin_push_tokens table
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_push_tokens (
  id              uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id        uuid        NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  expo_push_token text        NOT NULL,
  is_active       boolean     NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  UNIQUE (admin_id, expo_push_token)
);

-- -----------------------------------------------------------------
-- 4. save_admin_push_token — upsert Expo token for admin device
-- -----------------------------------------------------------------
CREATE OR REPLACE FUNCTION save_admin_push_token(
  p_admin_token     text,
  p_expo_push_token text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_admin_id uuid;
BEGIN
  IF p_admin_token IS NULL OR p_admin_token NOT LIKE 'admin_%' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  BEGIN
    v_admin_id := split_part(p_admin_token, '_', 2)::uuid;
  EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END;

  IF NOT EXISTS (SELECT 1 FROM admins WHERE id = v_admin_id AND is_active = true) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  INSERT INTO admin_push_tokens (admin_id, expo_push_token, is_active, updated_at)
  VALUES (v_admin_id, p_expo_push_token, true, now())
  ON CONFLICT (admin_id, expo_push_token)
  DO UPDATE SET is_active = true, updated_at = now();

  RETURN jsonb_build_object('success', true);
END;
$$;
