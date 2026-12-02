import ExperienciaProfissional from "../types/ExperienciaProfissional";

/**
 * Capitaliza a primeira letra de uma string.
 */
export function capitalizarPrimeiraLetra(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/**
 * Calcula e formata o tempo total de experiência em desenvolvimento de software.
 */
export function calcularTempoDeExperiencia(
  experiencias: ExperienciaProfissional[],
  referencia: Date = new Date()
): string {
  const experienciasNaArea = experiencias.filter(
    (experiencia) => experiencia.desenvolvedor
  );

  let mesesDeExperiencia = 0;

  experienciasNaArea.forEach((experiencia) => {
    const dataInicio = experiencia.dataInicio;
    const dataFim = experiencia.dataFim || referencia;

    const mesesNaEmpresa =
      (dataFim.getFullYear() - dataInicio.getFullYear()) * 12 +
      (dataFim.getMonth() - dataInicio.getMonth());

    mesesDeExperiencia += mesesNaEmpresa;
  });

  const anos = Math.floor(mesesDeExperiencia / 12);
  const mesesRestantes = mesesDeExperiencia % 12;
  let texto = "";

  if (mesesDeExperiencia > 11) {
    texto = `${anos} ${anos === 1 ? "ano" : "anos"}`;
    if (mesesRestantes !== 0) {
      texto += " e ";
    }
  }

  if (mesesRestantes !== 0) {
    texto +=
      mesesRestantes === 1 ? "1 mês" : `${mesesRestantes} meses`;
  }

  return texto;
}

/**
 * Formata uma data de experiência para exibição resumida (mês/ano ou apenas ano).
 */
export function formatarDataExperiencia(
  data: Date,
  dataInicio: Date,
  dataFim?: Date
): string {
  const diffInYears = dataFim
    ? dataFim.getFullYear() -
      dataInicio.getFullYear() +
      (dataFim.getMonth() - dataInicio.getMonth()) / 12
    : 0;

  if (diffInYears < 1) {
    return capitalizarPrimeiraLetra(
      data.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
      })
    );
  }

  return data.getFullYear().toString();
}

/**
 * Formata uma instância de Date como YYYY-MM-DD para serialização em JSON.
 */
export function formatarDataISO(data: Date): string {
  return data.toISOString().split("T")[0];
}
