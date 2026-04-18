/**
 * Función que retorna el texto recortado según la longitud máxima indicada
 * 
 * @param {*} text - el texto a cortar
 * @param {*} maxLength - la longitud máxima antes de cortar
 * @returns El texto con el corte aplicado según la longitud máxima
 */
export function truncateText(text, maxLength) {
  return text.length <= maxLength ? text : text.substring(0, maxLength - 1) + "…";
}
