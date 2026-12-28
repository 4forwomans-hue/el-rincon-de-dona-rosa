import React, { useEffect, useRef, useState } from 'react';
import { X, Share2, Download, Check } from 'lucide-react';
import { BRAND_HANDLE } from '../config/constants';
import { cardImageUrl, type TarotCard } from '../data/tarotDeck';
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

    const drawBase = (loadedImg?: HTMLImageElement | null) => {
      // Deep starry gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1E0F24');
      bg.addColorStop(0.5, '#2B1730');
      bg.addColorStop(1, '#3A1840');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft central radial glow
      const glow = ctx.createRadialGradient(w / 2, 700, 100, w / 2, 700, 720);
      glow.addColorStop(0, 'rgba(233, 189, 85, 0.22)');
      glow.addColorStop(1, 'rgba(233, 189, 85, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Double gold frame
      ctx.strokeStyle = 'rgba(233, 189, 85, 0.6)';
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, w - 96, h - 96);
      ctx.strokeStyle = 'rgba(233, 189, 85, 0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(66, 66, w - 132, h - 132);

      // Brand header
      ctx.fillStyle = '#E9BD55';
      ctx.font = '600 40px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('El Rincón de Doña Rosa', w / 2, 165);

      ctx.fillStyle = '#FBF6EC';
      ctx.font = '400 30px sans-serif';
      ctx.fillText(`Carta del Día para ${userName || 'ti'}`, w / 2, 225);

      // Tarot card frame
      const cw = 520;
      const ch = 820;
      const cx = (w - cw) / 2;
      const cy = 285;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cx, cy, cw, ch, 28);
      ctx.fillStyle = '#24102A';
      ctx.fill();
      ctx.clip();

      if (loadedImg) {
        ctx.save();
        if (reversed) {
          ctx.translate(cx + cw / 2, cy + (ch - 96) / 2);
          ctx.rotate(Math.PI);
          ctx.drawImage(loadedImg, -cw / 2, -(ch - 96) / 2, cw, ch - 96);
        } else {
          ctx.drawImage(loadedImg, cx, cy, cw, ch - 96);
        }
        ctx.restore();
      } else {
        // Fallback ornamental geometric center
        ctx.strokeStyle = 'rgba(233, 189, 85, 0.55)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w / 2, cy + 340, 118, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E9BD55';
        ctx.beginPath();
        ctx.moveTo(w / 2, cy + 250);
        ctx.lineTo(w / 2 + 24, cy + 316);
        ctx.lineTo(w / 2 + 90, cy + 340);
        ctx.lineTo(w / 2 + 24, cy + 364);
        ctx.lineTo(w / 2, cy + 430);
        ctx.lineTo(w / 2 - 24, cy + 364);
        ctx.lineTo(w / 2 - 90, cy + 340);
        ctx.lineTo(w / 2 - 24, cy + 316);
        ctx.closePath();
        ctx.fill();
      }

      // Cream bottom caption strip on card
      ctx.fillStyle = '#FBF6EC';
      ctx.fillRect(cx, cy + ch - 96, cw, 96);
      ctx.fillStyle = '#2B1730';
      ctx.font = '600 38px Georgia, serif';
      const titleText = card.roman ? `${card.roman} · ${card.name}` : card.name;
      ctx.fillText(titleText, w / 2, cy + ch - 36);
      ctx.restore();

      // Double gold frame around card
      ctx.strokeStyle = '#E9BD55';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(cx, cy, cw, ch, 28);
      ctx.stroke();

      if (reversed) {
        ctx.fillStyle = '#F7DC91';
        ctx.font = '600 28px sans-serif';
        ctx.fillText('Invertida', w / 2, cy + ch + 46);
      }

      // Cream handwritten quote block
      ctx.fillStyle = '#FBF6EC';
      ctx.beginPath();
      ctx.roundRect(110, 1185, 860, 260, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(233, 189, 85, 0.85)';
      ctx.lineWidth = 3;
      ctx.stroke();

      const snippet = (dailyMessage || (reversed ? card.reversed : card.upright)).slice(0, 210);
      ctx.fillStyle = '#2B1730';
      ctx.font = 'italic 34px Georgia, serif';
      const words = snippet.split(' ');
      let line = '';
      let y = 1255;
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > 760) {
          ctx.fillText(line, w / 2, y);
          line = word;
          y += 48;
          if (y > 1410) break;
        } else {
          line = test;
        }
      }
      if (line && y <= 1410) ctx.fillText(line, w / 2, y);

      // Alebrije badge
      if (alebrije) {
        const pal = ALEBRIJE_PALETTES[alebrije.monthIndex % 12];
        const stage = getAlebrijeStage(alebrije.daysCared);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.roundRect(140, 1495, 800, 140, 26);
        ctx.fill();
        ctx.strokeStyle = 'rgba(233, 189, 85, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(230, 1565, 44, 0, Math.PI * 2);
        ctx.fillStyle = pal.primary;
        ctx.fill();
        ctx.strokeStyle = alebrije.polarity === 'Sol' ? '#E9BD55' : '#E2E8F0';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(217, 1558, 7, 0, Math.PI * 2);
        ctx.arc(243, 1558, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#F7DC91';
        ctx.font = '600 30px Georgia, serif';
        ctx.fillText('Mi alebrije y yo', 305, 1552);

        ctx.fillStyle = '#FBF6EC';
        ctx.font = '400 28px sans-serif';
        ctx.fillText(
          `${alebrije.name || alebrije.animal} · ${stage} · ${alebrije.polarity === 'Sol' ? 'del Sol' : 'de la Luna'}`,
          305,
          1596
        );
        ctx.textAlign = 'center';
      }

      ctx.fillStyle = '#F7DC91';
      ctx.font = '500 28px sans-serif';
      ctx.fillText(`Número de la suerte: ${luckyNumber}`, w / 2, 1715);

      ctx.fillStyle = '#FBF6EC';
      ctx.font = '600 34px Georgia, serif';
      ctx.fillText(BRAND_HANDLE, w / 2, 1795);
    };

    drawBase(null);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => drawBase(img);
    img.onerror = () => drawBase(null);
    img.src = cardImageUrl(card.id);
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
        // canceled share dialog
      }
    }, 'image/png');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm glass-card !bg-[#2E1635]/95 p-5 text-[#FBF6EC] shadow-2xl flex flex-col gap-4 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-[20px] font-semibold">Compartir en Stories</h3>
            <p className="text-[13px] text-[#FBF6EC]/85">Formato 1080 × 1920 con tu carta y alebrije</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Cerrar"
          >
            <X strokeWidth={1.6} className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#E9BD55]/40 bg-[#1E0F24] aspect-[9/16] max-h-[420px] mx-auto">
          <canvas ref={canvasRef} className="w-full h-full object-contain" />
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="btn-gold w-full flex items-center justify-center gap-2"
        >
          {sharedDone ? <Check strokeWidth={1.8} className="w-5 h-5" /> : typeof navigator !== 'undefined' && 'share' in navigator ? <Share2 strokeWidth={1.8} className="w-5 h-5" /> : <Download strokeWidth={1.8} className="w-5 h-5" />}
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
