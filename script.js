// Substitua pelas suas credenciais do Supabase
const SUPABASE_URL = 'https://SEU_PROJETO.supabase.co';
const SUPABASE_ANON_KEY = 'SUA_CHAVE_ANONIMA';

// Inicializar cliente Supabase (via CDN, ver instruções abaixo)
const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Capturar formulário
const form = document.getElementById('form-candidato');
const mensagem = document.getElementById('mensagem');
const botao = document.getElementById('btn-confirmar');

form.addEventListener('submit', async (evento) => {
  evento.preventDefault(); // impedir recarregamento da página

  const nome = document.getElementById('nome').value.trim();
  const numero = document.getElementById('numero').value.trim();

  if (!nome || !numero) {
    mensagem.textContent = 'Preencha todos os campos.';
    mensagem.style.color = 'red';
    return;
  }

  botao.disabled = true;
  botao.textContent = 'Enviando...';
  mensagem.textContent = '';

  try {
    const { error } = await supabaseClient
      .from('candidatos')
      .insert({ nome: nome, numero: numero });

    if (error) throw error;

    mensagem.textContent = 'Cadastro realizado com sucesso!';
    mensagem.style.color = 'green';
    form.reset();
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = 'Erro ao cadastrar. Tente novamente.';
    mensagem.style.color = 'red';
  } finally {
    botao.disabled = false;
    botao.textContent = 'Confirmar';
  }
});