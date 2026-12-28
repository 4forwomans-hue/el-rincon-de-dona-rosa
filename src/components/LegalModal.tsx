import React from 'react';
import { X } from 'lucide-react';
import { CONTACT_EMAIL } from '../config/constants';
import { t } from '../config/i18n';
import type { LegalPageId } from '../types/app';

interface LegalModalProps {
  page: LegalPageId | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ page, onClose }) => {
  if (!page) return null;

  const titles: Record<LegalPageId, string> = {
    terminos: 'Términos de uso',
    privacidad: 'Política de privacidad',
    reembolsos: 'Política de reembolsos',
    contacto: 'Contacto',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-6 text-[#FBF6EC] shadow-2xl max-h-[85vh] overflow-y-auto space-y-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-serif text-xl font-semibold">{titles[page]}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-sm text-[#FBF6EC]/85 leading-relaxed space-y-3">
          {page === 'terminos' && (
            <>
              <p>
                <strong>El Rincón de Doña Rosa</strong> ofrece contenido digital de reflexión, autoconocimiento y entretenimiento inspirado en tradiciones de tarot, astrología, numerología y ángeles.
              </p>
              <p>
                <strong>Personaje e inteligencia artificial:</strong> {t('donaRosaTagline')} Todas las lecturas, mensajes diarios y respuestas del chat son generados por inteligencia artificial al momento a partir de significados tradicionales; no son escritos en vivo por una persona real.
              </p>
              <p>
                <strong>Entrega inmediata y edad mínima:</strong> Todo contenido adquirido es digital y personal, con entrega inmediata. El uso de la aplicación está reservado exclusivamente a personas mayores de 18 años.
              </p>
              <p>{t('legalFooterNotice')}</p>
            </>
          )}

          {page === 'privacidad' && (
            <>
              <p>
                <strong>Qué datos guardamos:</strong> nombre, correo electrónico, fecha de nacimiento (y hora/ciudad solo si abres tu Mapa Astral 2027), país y las preguntas que realizas en el chat.
              </p>
              <p>
                <strong>Para qué los usamos:</strong> personalizar tus lecturas diarias, cuidar tu racha, guardar tus códigos desbloqueados y calcular datos astronómicos y numerológicos.
              </p>
              <p>
                <strong>Dónde se guardan:</strong> en la versión actual, tus datos se almacenan localmente en tu propio dispositivo (localStorage), ligados a tu correo. No vendemos ni alquilamos tus datos a terceros.
              </p>
              <p>
                <strong>Eliminación de datos:</strong> puedes limpiar los datos de tu navegador en cualquier momento o escribirnos a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#E9BD55] underline">
                  {CONTACT_EMAIL}
                </a>{' '}
                para solicitar la eliminación de tu registro o cualquier duda de privacidad.
              </p>
            </>
          )}

          {page === 'reembolsos' && (
            <>
              <p>
                Cuentas con <strong>10 días calendario</strong> a partir de la fecha de compra para solicitar un reembolso escribiendo a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#E9BD55] underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
              <p>
                Al procesarse un reembolso, el acceso al artículo reembolsado se retira y ese mismo producto no podrá volver a adquirirse con el mismo correo electrónico.
              </p>
              <p>
                Los pedidos repetidos de reembolso pueden llevar a la suspensión o bloqueo de la cuenta para proteger la integridad del servicio.
              </p>
            </>
          )}

          {page === 'contacto' && (
            <>
              <p>
                ¿Tienes alguna duda sobre tus compras, un código de desbloqueo o tus datos? Escríbenos y te responderemos con cariño:
              </p>
              <p className="font-serif text-lg text-[#E9BD55]">
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p className="text-xs text-[#FBF6EC]/70">
                Tiempo estimado de respuesta: 1 a 2 días hábiles.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] min-h-[44px]"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
