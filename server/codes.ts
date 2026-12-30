// Códigos de desbloqueo: viven SOLO en el servidor (no llegan al navegador).
// Cada producto de Cakto entrega su código en el correo de acceso.
export const UNLOCK_CODES: Record<string, string[]> = {
  "guia_2027": [
    "GUIA-2ZM583"
  ],
  "tirada_3": [
    "ROSA-XMJ5WH",
    "GUIA-F8999J"
  ],
  "cruz_celta": [
    "ROSA-ENU642"
  ],
  "tema_amor": [
    "ROSA-7QYXWY"
  ],
  "tema_trabajo": [
    "ROSA-JM2MNM"
  ],
  "tema_dinero": [
    "ROSA-457K6S"
  ],
  "tema_familia": [
    "ROSA-CPW433"
  ],
  "tema_decision": [
    "ROSA-UX5GP6"
  ],
  "mapa_astral_2027": [
    "ROSA-DME746",
    "GUIA-6J3QMQ"
  ],
  "prevision_cumpleanos": [
    "ROSA-KLGPN5"
  ],
  "compatibilidad": [
    "ROSA-VA92R9"
  ],
  "alma_gemela": [
    "ROSA-6XGPQP"
  ],
  "constelacion_familiar": [
    "ROSA-GTGRHY"
  ],
  "matriz_destino": [
    "ROSA-9HAGUA"
  ],
  "ano_personal_2027": [
    "ROSA-D3YD2Y"
  ],
  "numeros_repetidos": [
    "ROSA-YWRUFT"
  ],
  "angel_guarda": [
    "ROSA-EVHS3Y"
  ],
  "numeros_biblia": [
    "ROSA-SZCLML"
  ],
  "registros_akashicos": [
    "ROSA-J4KGA6"
  ],
  "rituales_especiales": [
    "ROSA-TSFEG7"
  ],
  "horoscopo_semanal_mensual": [
    "ROSA-BP3WYK"
  ],
  "calendario_lunar": [
    "ROSA-D7DWXY"
  ],
  "pack_chat_5": [
    "ROSA-DC8CQW"
  ],
  "pase_7_regalo": [
    "ROSA-FFNKQK"
  ],
  "pase_30": [
    "ROSA-DQHQC4"
  ],
  "pase_1_ano": [
    "ROSA-32GTGU"
  ]
};

export function findProductByCode(code: string): string | null {
  const c = code.trim().toUpperCase();
  for (const [productId, list] of Object.entries(UNLOCK_CODES)) {
    if (list.includes(c)) return productId;
  }
  return null;
}
