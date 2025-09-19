import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface CopyChartButtonProps {
  chartElementId?: string;
  chartTitle?: string;
  className?: string;
}

export function CopyChartButton({ chartElementId, chartTitle = "gráfico", className = "" }: CopyChartButtonProps) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const handleCopyChart = async () => {
    try {
      setError(false);
      
      // Verifica se o Clipboard API está disponível
      if (!navigator.clipboard || !navigator.clipboard.write) {
        throw new Error('Clipboard API não está disponível neste navegador');
      }

      // Encontra o elemento do gráfico
      let chartElement = null;
      
      if (chartElementId) {
        chartElement = document.getElementById(chartElementId);
      }
      
      if (!chartElement) {
        const copyButton = document.activeElement as HTMLElement;
        chartElement = copyButton?.closest('[data-chart-container]') ||
                      copyButton?.closest('.bg-card') as HTMLElement;
      }

      if (!chartElement) {
        throw new Error('Elemento do gráfico não encontrado');
      }

      // Usa html2canvas para capturar o gráfico
      const html2canvas = (await import('html2canvas')).default;
      
      const canvas = await html2canvas(chartElement, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true,
        ignoreElements: (element) => {
          return element.tagName === 'BUTTON' || 
                 element.classList.contains('copy-chart-button');
        }
      });

      // Converte canvas para blob
      canvas.toBlob(async (blob) => {
        if (blob) {
          try {
            const item = new ClipboardItem({ 'image/png': blob });
            await navigator.clipboard.write([item]);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch (clipError) {
            console.error('Erro ao copiar para clipboard:', clipError);
            setError(true);
            setTimeout(() => setError(false), 3000);
          }
        }
      }, 'image/png');

    } catch (error) {
      console.error('Erro ao processar gráfico:', error);
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  const getTooltipText = () => {
    if (copied) return 'Copiado para área de transferência!';
    if (error) return 'Erro ao copiar. Tente novamente.';
    return 'Copiar gráfico';
  };

  const getButtonTitle = () => {
    if (copied) return 'Copiado para área de transferência!';
    if (error) return 'Erro ao copiar. Tente novamente.';
    return 'Copiar gráfico para área de transferência';
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"  
            size="sm"
            onClick={handleCopyChart}
            className={`copy-chart-button h-8 w-8 p-0 hover:bg-muted ${className}`}
            title={getButtonTitle()}
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : error ? (
              <Copy className="h-4 w-4 text-red-600" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{getTooltipText()}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}