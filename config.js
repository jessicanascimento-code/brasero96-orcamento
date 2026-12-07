/* Conexão com o Supabase. Preencha com os dados do seu projeto
   (Supabase > Project Settings > API: "Project URL" e a chave "anon public").
   A chave anon é pública por natureza; quem protege a edição são as regras do banco (schema.sql).
   Deixe em branco para usar o modo demonstração (salva só no navegador). */
window.B96_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",

  /* Planilha do Google que registra cada orçamento enviado (a mesma do site antigo).
     Deixe em branco para desligar o registro. */
  sheetsWebappUrl: "https://script.google.com/macros/s/AKfycbxYMQfxM_fUjEriLlDa2__LhJ54ziYX7pQMOKppM0x1um6ckkB2JC4Ju0fdRbSRNS6NAw/exec"
};
