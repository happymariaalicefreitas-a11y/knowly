-- ============================================================
--  KNOWLY – Supabase PostgreSQL Schema
--  ODS 4 – Educação de Qualidade
--  Versão: 1.0
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- TABELA: profiles
-- Perfil do aluno vinculado ao auth.users do Supabase
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  data_nasc     DATE,
  idade         INT GENERATED ALWAYS AS (
    DATE_PART('year', AGE(CURRENT_DATE, data_nasc))::INT
  ) STORED,
  serie         TEXT,                          -- ex: '9ef', '1em'
  avatar_emoji  TEXT DEFAULT '🦉',
  avatar_color  TEXT DEFAULT '#7c3aed',
  xp            INT NOT NULL DEFAULT 0,
  nivel         INT NOT NULL DEFAULT 1,
  streak        INT NOT NULL DEFAULT 0,
  streak_max    INT NOT NULL DEFAULT 0,
  ultimo_estudo DATE,
  goal          TEXT,                          -- 'notas','vestibular','idioma','disciplina','curiosidade'
  notif_on      BOOLEAN NOT NULL DEFAULT TRUE,
  dark_mode     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: diagnostico
-- Diagnóstico inicial do aluno (respostas do onboarding)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.diagnostico (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  faixa_etaria  TEXT,
  serie         TEXT,
  materias_diff TEXT[],                        -- array de matérias com dificuldade
  tempo_estudo  INT,                           -- minutos por dia
  objetivo      TEXT,
  completed_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: subjects (matérias)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.subjects (
  id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug     TEXT NOT NULL UNIQUE,              -- 'matematica','portugues','ingles'...
  name     TEXT NOT NULL,
  emoji    TEXT NOT NULL,
  color    TEXT NOT NULL DEFAULT '#7c3aed',
  order_n  INT NOT NULL DEFAULT 0
);

INSERT INTO public.subjects (slug, name, emoji, color, order_n) VALUES
  ('matematica', 'Matemática',  '➗', '#7c3aed', 1),
  ('portugues',  'Português',   '📖', '#ec4899', 2),
  ('ciencias',   'Ciências',    '🔬', '#10b981', 3),
  ('historia',   'História',    '🏛️', '#f59e0b', 4),
  ('geografia',  'Geografia',   '🌍', '#3b82f6', 5),
  ('ingles',     'Inglês',      '🇬🇧', '#0891b2', 6),
  ('fisica',     'Física',      '⚡', '#6366f1', 7),
  ('quimica',    'Química',     '🧪', '#14b8a6', 8),
  ('biologia',   'Biologia',    '🧬', '#22c55e', 9),
  ('espanhol',   'Espanhol',    '🇪🇸', '#ef4444', 10)
ON CONFLICT (slug) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- TABELA: trilhas (learning paths)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.trilhas (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id  UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  nivel_req   INT NOT NULL DEFAULT 1,         -- nível mínimo para desbloquear
  order_n     INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: lessons (aulas)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.lessons (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trilha_id    UUID REFERENCES public.trilhas(id) ON DELETE SET NULL,
  subject_id   UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  subtitle     TEXT,
  content_md   TEXT,                          -- conteúdo em Markdown
  video_url    TEXT,
  xp_reward    INT NOT NULL DEFAULT 30,
  duration_min INT NOT NULL DEFAULT 20,       -- duração estimada em minutos
  order_n      INT NOT NULL DEFAULT 0,
  is_active    BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: questions (questões dos exercícios)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.questions (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id    UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
  subject_id   UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  question     TEXT NOT NULL,
  options      JSONB NOT NULL,                -- [{text:'...', correct:true|false}]
  explanation  TEXT,                          -- explicação da resposta correta
  xp_reward    INT NOT NULL DEFAULT 16,
  difficulty   SMALLINT NOT NULL DEFAULT 1,  -- 1=fácil, 2=médio, 3=difícil
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: user_progress (progresso do aluno por aula)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.user_progress (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  lesson_id    UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  status       TEXT NOT NULL DEFAULT 'not_started', -- 'not_started','in_progress','completed'
  pct_done     SMALLINT NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  xp_earned    INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: quiz_sessions (sessões de exercícios)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.quiz_sessions (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  subject_id   UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  total_q      INT NOT NULL,
  correct_q    INT NOT NULL DEFAULT 0,
  xp_earned    INT NOT NULL DEFAULT 0,
  score_pct    NUMERIC(5,2) GENERATED ALWAYS AS (
    CASE WHEN total_q > 0 THEN (correct_q::NUMERIC / total_q) * 100 ELSE 0 END
  ) STORED,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: study_routine (rotina de estudos)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.study_routine (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  hora_inicio TIME NOT NULL,
  duracao_min INT NOT NULL DEFAULT 30,
  dias_semana INT[] NOT NULL DEFAULT '{1,2,3,4,5}', -- 0=Dom,1=Seg,...,6=Sab
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: achivements (conquistas)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.achievements (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  description TEXT,
  emoji       TEXT NOT NULL,
  xp_bonus    INT NOT NULL DEFAULT 0,
  condition   JSONB                            -- {'type':'streak','value':7}
);

INSERT INTO public.achievements (slug, name, description, emoji, xp_bonus, condition) VALUES
  ('first_lesson',  'Primeira Aula',    'Completou sua primeira aula',          '🎯', 50,  '{"type":"lessons_done","value":1}'),
  ('streak_3',      '3 dias',           'Estudou 3 dias seguidos',              '🔥', 30,  '{"type":"streak","value":3}'),
  ('streak_7',      '7 dias seguidos',  'Estudou 7 dias seguidos',              '🔥', 100, '{"type":"streak","value":7}'),
  ('streak_30',     'Mês de foco',      'Estudou 30 dias seguidos',             '🔥', 500, '{"type":"streak","value":30}'),
  ('perfect_quiz',  'Nota perfeita',    'Acertou todas as questões de um quiz', '💯', 80,  '{"type":"quiz_score","value":100}'),
  ('marathon',      'Maratonista',      'Completou 10 aulas',                   '⚡', 150, '{"type":"lessons_done","value":10}'),
  ('owl_master',    'Mestre Coruja',    'Alcançou o nível 10',                  '🦉', 300, '{"type":"level","value":10}'),
  ('legend',        'Lenda',            'Alcançou 5000 XP',                     '🌟', 500, '{"type":"xp","value":5000}')
ON CONFLICT (slug) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- TABELA: user_achievements
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.user_achievements (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- ─────────────────────────────────────────────────────────────
-- TABELA: tutor_sessions (aulas com tutores)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.tutor_sessions (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id   UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  tutor_id     UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  subject_id   UUID REFERENCES public.subjects(id) ON DELETE SET NULL,
  status       TEXT NOT NULL DEFAULT 'pending', -- 'pending','confirmed','completed','cancelled'
  scheduled_at TIMESTAMPTZ,
  duration_min INT DEFAULT 60,
  notes        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- VIEWS
-- ─────────────────────────────────────────────────────────────

-- Ranking de alunos por XP
CREATE OR REPLACE VIEW public.ranking AS
  SELECT
    p.id,
    p.nome,
    p.avatar_emoji,
    p.xp,
    p.nivel,
    p.streak,
    RANK() OVER (ORDER BY p.xp DESC) AS rank_pos
  FROM public.profiles p
  ORDER BY p.xp DESC;

-- Progresso por matéria
CREATE OR REPLACE VIEW public.subject_progress AS
  SELECT
    up.user_id,
    s.slug   AS subject_slug,
    s.name   AS subject_name,
    s.emoji,
    COUNT(*)                                    AS total_lessons,
    COUNT(*) FILTER (WHERE up.status = 'completed') AS done_lessons,
    ROUND(
      COUNT(*) FILTER (WHERE up.status = 'completed') * 100.0 / NULLIF(COUNT(*), 0), 1
    )                                           AS pct_done,
    COALESCE(SUM(up.xp_earned), 0)             AS xp_earned
  FROM public.user_progress up
  JOIN public.lessons l       ON l.id = up.lesson_id
  JOIN public.subjects s      ON s.id = l.subject_id
  GROUP BY up.user_id, s.slug, s.name, s.emoji;

-- ─────────────────────────────────────────────────────────────
-- FUNCTIONS & TRIGGERS
-- ─────────────────────────────────────────────────────────────

-- Atualiza updated_at automaticamente
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_profiles_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_user_progress_updated
  BEFORE UPDATE ON public.user_progress
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Recalcula nível ao atualizar XP
CREATE OR REPLACE FUNCTION public.recalc_level()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.nivel = FLOOR(NEW.xp / 300) + 1;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_recalc_level
  BEFORE INSERT OR UPDATE OF xp ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.recalc_level();

-- Atualiza streak ao registrar estudo
CREATE OR REPLACE FUNCTION public.update_streak(p_user_id UUID)
RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE
  v_last    DATE;
  v_today   DATE := CURRENT_DATE;
  v_streak  INT;
BEGIN
  SELECT ultimo_estudo, streak INTO v_last, v_streak
  FROM public.profiles WHERE id = p_user_id;

  IF v_last = v_today THEN
    -- Já estudou hoje, sem mudança
    NULL;
  ELSIF v_last = v_today - 1 THEN
    -- Continuou o streak
    UPDATE public.profiles
    SET streak = streak + 1,
        streak_max = GREATEST(streak_max, streak + 1),
        ultimo_estudo = v_today
    WHERE id = p_user_id;
  ELSE
    -- Streak quebrado
    UPDATE public.profiles
    SET streak = 1, ultimo_estudo = v_today
    WHERE id = p_user_id;
  END IF;
END;
$$;

-- ─────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────────────────────────
ALTER TABLE public.profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnostico       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_sessions     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_routine     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_sessions    ENABLE ROW LEVEL SECURITY;

-- profiles: cada usuário vê/edita apenas o próprio perfil
CREATE POLICY "profiles_self"
  ON public.profiles FOR ALL
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Ranking é público (somente leitura)
CREATE POLICY "ranking_read"
  ON public.profiles FOR SELECT
  USING (TRUE);

-- Conteúdos (aulas, matérias, trilhas) são públicos
ALTER TABLE public.subjects   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trilhas    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "subjects_read"   ON public.subjects    FOR SELECT USING (TRUE);
CREATE POLICY "trilhas_read"    ON public.trilhas     FOR SELECT USING (TRUE);
CREATE POLICY "lessons_read"    ON public.lessons     FOR SELECT USING (TRUE);
CREATE POLICY "questions_read"  ON public.questions   FOR SELECT USING (TRUE);
CREATE POLICY "achievements_read" ON public.achievements FOR SELECT USING (TRUE);

-- Progresso: usuário lê/escreve apenas o próprio
CREATE POLICY "progress_self"
  ON public.user_progress FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "quiz_self"
  ON public.quiz_sessions FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "routine_self"
  ON public.study_routine FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "ach_self"
  ON public.user_achievements FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─────────────────────────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_profiles_xp         ON public.profiles(xp DESC);
CREATE INDEX IF NOT EXISTS idx_user_progress_user  ON public.user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_lesson ON public.user_progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_user  ON public.quiz_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_lessons_subject     ON public.lessons(subject_id);
CREATE INDEX IF NOT EXISTS idx_lessons_trilha      ON public.lessons(trilha_id);
CREATE INDEX IF NOT EXISTS idx_questions_subject   ON public.questions(subject_id);
CREATE INDEX IF NOT EXISTS idx_study_routine_user  ON public.study_routine(user_id);
