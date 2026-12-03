-- Dados inteiramente fictícios para desenvolvimento e demonstração.
-- Estes registos não criam contas no Supabase Auth.
-- auth_user_id fica NULL até serem associadas contas de teste reais.

insert into public.utilizador (id, auth_user_id, nome, email, perfil)
values
    ('11111111-1111-4111-8111-111111111111', null, 'Coordenador de Demonstração', 'coordenador.demo@example.com', 'coordenador'),
    ('22222222-2222-4222-8222-222222222222', null, 'Professor de Demonstração A', 'professor.a.demo@example.com', 'professor'),
    ('33333333-3333-4333-8333-333333333333', null, 'Professor de Demonstração B', 'professor.b.demo@example.com', 'professor')
on conflict (id) do nothing;

insert into public.turma (id, nome, ano_classe, curso, arquivada, professor_id)
values
    (1, 'Turma Demo A', '10.ª classe', 'Curso de Demonstração', false, '22222222-2222-4222-8222-222222222222'),
    (2, 'Turma Demo B', '11.ª classe', 'Curso de Demonstração', false, '33333333-3333-4333-8333-333333333333')
on conflict (id) do nothing;

insert into public.aluno (id, nome, data_nascimento, numero_processo, turma_id)
values
    (1, 'Aluno Fictício Um', '2009-04-12', 'DEMO-ALU-001', 1),
    (2, 'Aluno Fictício Dois', '2009-09-23', 'DEMO-ALU-002', 1),
    (3, 'Aluno Fictício Três', '2008-02-08', 'DEMO-ALU-003', 2)
on conflict (id) do nothing;

insert into public.ocorrencia (id, data, hora, local, tipo, descricao, registada_por)
values
    (1, '2025-10-14', '10:15', 'Pátio de demonstração', 'Conflito verbal',
     'Registo fictício criado apenas para testar a aplicação.', '11111111-1111-4111-8111-111111111111'),
    (2, '2025-10-16', '14:20', 'Sala de demonstração', 'Atraso',
     'Segundo registo fictício para testar a consulta de ocorrências.', '11111111-1111-4111-8111-111111111111')
on conflict (id) do nothing;

insert into public.aluno_ocorrencia (id, aluno_id, ocorrencia_id)
values
    (1, 1, 1),
    (2, 2, 1),
    (3, 3, 2)
on conflict (id) do nothing;

insert into public.participante (id, ocorrencia_id, utilizador_id, papel)
values
    (1, 1, '22222222-2222-4222-8222-222222222222', 'testemunha'),
    (2, 2, '33333333-3333-4333-8333-333333333333', 'interveniente')
on conflict (id) do nothing;

insert into public.medida (id, aluno_ocorrencia_id, descricao, data, estado)
values
    (1, 1, 'Conversa de orientação fictícia', '2025-10-15', 'aplicada'),
    (2, 2, 'Conversa de orientação fictícia', '2025-10-15', 'em cumprimento'),
    (3, 3, 'Registo de medida fictícia', '2025-10-17', 'cumprida')
on conflict (id) do nothing;

-- Ajustar as sequências para que os próximos registos automáticos
-- não reutilizem os IDs inseridos neste seed.
select setval(pg_get_serial_sequence('public.turma', 'id'),
              coalesce((select max(id) from public.turma), 1));
select setval(pg_get_serial_sequence('public.aluno', 'id'),
              coalesce((select max(id) from public.aluno), 1));
select setval(pg_get_serial_sequence('public.ocorrencia', 'id'),
              coalesce((select max(id) from public.ocorrencia), 1));
select setval(pg_get_serial_sequence('public.aluno_ocorrencia', 'id'),
              coalesce((select max(id) from public.aluno_ocorrencia), 1));
select setval(pg_get_serial_sequence('public.participante', 'id'),
              coalesce((select max(id) from public.participante), 1));
select setval(pg_get_serial_sequence('public.medida', 'id'),
              coalesce((select max(id) from public.medida), 1));