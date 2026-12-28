import React, { useEffect, useRef, useState } from 'react';
import { X, Share2, Download, Check } from 'lucide-react';
import { BRAND_HANDLE } from '../config/constants';
import type { TarotCard } from '../data/tarotDeck';
import type { AlebrijeState } from '../types/app';
import { ALEBRIJE_PALETTES, getAlebrijeStage } from '../utils/helpers';

interface ShareStoryModalProps {
  open: boolean;
  onClose: () => void;
  card: TarotCard;
  reversed: boolean;
  dailyMessage: string;
  alebrije: AlebrijeState | null;
  userName: string;
  luckyNumber: number;
  alreadyRewarded: boolean;
  onShared: () => void;
}

export const ShareStoryModal: React.FC<ShareStoryModalProps> = ({
  open,
  onClose,
  card,
  reversed,
  dailyMessage,
  alebrije,
  userName,
  luckyNumber,
  alreadyRewarded,
  onShared,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sharedDone, setSharedDone] = useState(false);

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1080;
    const h = 1920;
    canvas.width = w;
    canvas.height = h;

    // Background plum gradient
    const bg = ctx.createRadialGradient(w / 2, 520, 120, w / 2, 960, 1250);
    bg.addColorStop(0, '#7A2348');
    bg.addColorStop(0.55, '#3D1D43');
    bg.addColorStop(1, '#2B1730');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle double gold border
    ctx.strokeStyle = 'rgba(233, 189, 85, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.strokeStyle = 'rgba(233, 189, 85, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, w - 132, h - 132);

    // Logo emblem circle
    ctx.beginPath();
    ctx.arc(w / 2, 190, 58, 0, Math.PI * 2);
    ctx.fillStyle = '#4A1A3A';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#E9BD55';
    ctx.stroke();

    // Small candle flame inside emblem
    ctx.beginPath();
    ctx.moveTo(w / 2, 152);
    ctx.quadraticCurveTo(w / 2 + 22, 184, w / 2, 204);
    ctx.quadraticCurveTo(w / 2 - 22, 184, w / 2, 152);
    ctx.fillStyle = '#E9BD55';
    ctx.fill();
    ctx.fillStyle = '#FBF6EC';
    ctx.fillRect(w / 2 - 12, 206, 24, 24);

    // Header
    ctx.fillStyle = '#E9BD55';
    ctx.font = '600 32px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('El Rincón de Doña Rosa', w / 2, 305);

    ctx.fillStyle = 'rgba(251, 246, 236, 0.78)';
    ctx.font = '400 28px sans-serif';
    ctx.fillText(`Carta del Día para ${userName || 'ti'}`, w / 2, 355);

    // Tarot card rectangle
    const cx = (w - 440) / 2;
    const cy = 415;
    ctx.fillStyle = '#FBF6EC';
    ctx.beginPath();
    ctx.roundRect(cx, cy, 440, 660, 32);
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#E9BD55';
    ctx.stroke();

    ctx.strokeStyle = 'rgba(122, 35, 72, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx + 24, cy + 24, 392, 612, 20);
    ctx.stroke();

    // Card inner circle & star
    ctx.fillStyle = '#7A2348';
    ctx.font = '700 40px Georgia, serif';
    ctx.fillText(card.roman ?? String(card.num ?? ''), w / 2, cy + 95);

    ctx.beginPath();
    ctx.arc(w / 2, cy + 290, 108, 0, Math.PI * 2);
    ctx.fillStyle = '#2B1730';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#E9BD55';
    ctx.stroke();

    // Gold 4-point star
    ctx.fillStyle = '#E9BD55';
    ctx.beginPath();
    ctx.moveTo(w / 2, cy + 218);
    ctx.lineTo(w / 2 + 18, cy + 272);
    ctx.lineTo(w / 2 + 72, cy + 290);
    ctx.lineTo(w / 2 + 18, cy + 308);
    ctx.lineTo(w / 2, cy + 362);
    ctx.lineTo(w / 2 - 18, cy + 308);
    ctx.lineTo(w / 2 - 72, cy + 290);
    ctx.lineTo(w / 2 - 18, cy + 272);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#2B1730';
    ctx.font = '700 46px Georgia, serif';
    ctx.fillText(card.name, w / 2, cy + 515);

    ctx.fillStyle = '#7A2348';
    ctx.font = '500 30px sans-serif';
    ctx.fillText(reversed ? `${card.keyword} · Invertida` : card.keyword, w / 2, cy + 575);

    // Daily phrase wrap
    const snippet = (dailyMessage || (reversed ? card.reversed : card.upright)).slice(0, 210);
    ctx.fillStyle = '#FBF6EC';
    ctx.font = 'italic 36px Georgia, serif';
    const words = snippet.split(' ');
    let line = '';
    let y = 1175;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 820) {
        ctx.fillText(line, w / 2, y);
        line = word;
        y += 50;
        if (y > 1380) break;
      } else {
        line = test;
      }
    }
    if (line && y <= 1380) ctx.fillText(line, w / 2, y);

    // Alebrije badge block
    if (alebrije) {
      const pal = ALEBRIJE_PALETTES[alebrije.monthIndex % 12];
      const stage = getAlebrijeStage(alebrije.daysCared);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.roundRect(140, 1460, 800, 150, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(233, 189, 85, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Small alebrije emblem circle
      ctx.beginPath();
      ctx.arc(235, 1535, 48, 0, Math.PI * 2);
      ctx.fillStyle = pal.primary;
      ctx.fill();
      ctx.strokeStyle = alebrije.polarity === 'Sol' ? '#E9BD55' : '#E2E8F0';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#FBF6EC';
      ctx.beginPath();
      ctx.arc(220, 1528, 7, 0, Math.PI * 2);
      ctx.arc(250, 1528, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#E9BD55';
      ctx.font = '600 30px Georgia, serif';
      ctx.fillText('Mi alebrije y yo', 315, 1520);

      ctx.fillStyle = '#FBF6EC';
      ctx.font = '400 28px sans-serif';
      ctx.fillText(
        `${alebrije.name || alebrije.animal} · ${stage} · ${alebrije.polarity === 'Sol' ? 'del Sol' : 'de la Luna'}`,
        315,
        1565
      );
      ctx.textAlign = 'center';
    }

    // Lucky number & handle footer
    ctx.fillStyle = '#E9BD55';
    ctx.font = '500 28px sans-serif';
    ctx.fillText(`Número de la suerte: ${luckyNumber}`, w / 2, 1705);

    ctx.fillStyle = 'rgba(251, 246, 236, 0.72)';
    ctx.font = '600 34px Georgia, serif';
    ctx.fillText(BRAND_HANDLE, w / 2, 1795);
  }, [open, card, reversed, dailyMessage, alebrije, userName, luckyNumber]);

  if (!open) return null;

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'carta-del-dia-dona-rosa.png', { type: 'image/png' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Mi Carta del Día — El Rincón de Doña Rosa',
            text: `Hoy me salió ${card.name}.`,
            files: [file],
          });
        } else {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'carta-del-dia-dona-rosa.png';
          a.click();
          URL.revokeObjectURL(url);
        }
        setSharedDone(true);
        onShared();
      } catch {
        // User canceled share dialog
      }
    }, 'image/png');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-5 text-[#FBF6EC] shadow-2xl flex flex-col gap-4 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg font-semibold">Compartir en Stories</h3>
            <p className="text-xs text-[#FBF6EC]/70">Formato 1080 × 1920 con tu alebrije</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#E9BD55]/30 bg-[#2B1730] aspect-[9/16] max-h-[420px] mx-auto">
          <canvas ref={canvasRef} className="w-full h-full object-contain" />
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors flex items-center justify-center gap-2 min-h-[48px]"
        >
          {sharedDone ? <Check className="w-4 h-4" /> : typeof navigator !== 'undefined' && 'share' in navigator ? <Share2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
          <span>
            {sharedDone
              ? '¡Lista!'
              : alreadyRewarded
                ? 'Compartir o descargar'
                : 'Compartir (+10 pétalas)'}
          </span>
        </button>
      </div>
    </div>
  );
};
