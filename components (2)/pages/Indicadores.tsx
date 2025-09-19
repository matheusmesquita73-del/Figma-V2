import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { Button } from '../ui/button';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { GaugeChart } from '../GaugeChart';
import { MetricasDetalhadas } from '../MetricasDetalhadas';
import { FilterBarIndicadores } from '../FilterBarIndicadores';
import { CopyChartButton } from '../CopyChartButton';
import { TooltipProvider } from '../ui/tooltip';

// Dados base para diferentes indicadores
const indicadoresData = {
  receita: {
    nome: 'Receita',
    formato: 'currency' as const,
    dadosMensais: [
      { mes: 'Jan', meta: 850000, real: 920000, anoAnterior: 800000 },
      { mes: 'Fev', meta: 850000, real: 780000, anoAnterior: 750000 },
      { mes: 'Mar', meta: 850000, real: 950000, anoAnterior: 820000 },
      { mes: 'Abr', meta: 850000, real: 820000, anoAnterior: 780000 },
      { mes: 'Mai', meta: 850000, real: 890000, anoAnterior: 810000 },
      { mes: 'Jun', meta: 850000, real: 920000, anoAnterior: 850000 }
    ],
    dadosAcumulados: [
      { mes: 'Jan', meta: 850000, real: 920000, anoAnterior: 800000 },
      { mes: 'Fev', meta: 1700000, real: 1700000, anoAnterior: 1550000 },
      { mes: 'Mar', meta: 2550000, real: 2650000, anoAnterior: 2370000 },
      { mes: 'Abr', meta: 3400000, real: 3470000, anoAnterior: 3150000 },
      { mes: 'Mai', meta: 4250000, real: 4360000, anoAnterior: 3960000 },
      { mes: 'Jun', meta: 5100000, real: 5280000, anoAnterior: 4810000 }
    ]
  },
  boletos: {
    nome: 'Boletos',
    formato: 'number' as const,
    dadosMensais: [
      { mes: 'Jan', meta: 450, real: 380, anoAnterior: 420 },
      { mes: 'Fev', meta: 450, real: 420, anoAnterior: 400 },
      { mes: 'Mar', meta: 450, real: 480, anoAnterior: 430 },
      { mes: 'Abr', meta: 450, real: 390, anoAnterior: 410 },
      { mes: 'Mai', meta: 450, real: 440, anoAnterior: 395 },
      { mes: 'Jun', meta: 450, real: 380, anoAnterior: 385 }
    ],
    dadosAcumulados: [
      { mes: 'Jan', meta: 450, real: 380, anoAnterior: 420 },
      { mes: 'Fev', meta: 900, real: 800, anoAnterior: 820 },
      { mes: 'Mar', meta: 1350, real: 1280, anoAnterior: 1250 },
      { mes: 'Abr', meta: 1800, real: 1670, anoAnterior: 1660 },
      { mes: 'Mai', meta: 2250, real: 2110, anoAnterior: 2055 },
      { mes: 'Jun', meta: 2700, real: 2490, anoAnterior: 2440 }
    ]
  },
  'boleto-medio': {
    nome: 'Boleto Médio',
    formato: 'currency' as const,
    dadosMensais: [
      { mes: 'Jan', meta: 1890, real: 2420, anoAnterior: 1900 },
      { mes: 'Fev', meta: 1890, real: 1860, anoAnterior: 1875 },
      { mes: 'Mar', meta: 1890, real: 1980, anoAnterior: 1910 },
      { mes: 'Abr', meta: 1890, real: 2100, anoAnterior: 1900 },
      { mes: 'Mai', meta: 1890, real: 2020, anoAnterior: 1920 },
      { mes: 'Jun', meta: 1890, real: 2420, anoAnterior: 2200 }
    ],
    dadosAcumulados: [
      { mes: 'Jan', meta: 1890, real: 2420, anoAnterior: 1900 },
      { mes: 'Fev', meta: 1890, real: 2125, anoAnterior: 1888 },
      { mes: 'Mar', meta: 1890, real: 2070, anoAnterior: 1895 },
      { mes: 'Abr', meta: 1890, real: 2078, anoAnterior: 1896 },
      { mes: 'Mai', meta: 1890, real: 2067, anoAnterior: 1903 },
      { mes: 'Jun', meta: 1890, real: 2121, anoAnterior: 1965 }
    ]
  },
  itens: {
    nome: 'Itens',
    formato: 'number' as const,
    dadosMensais: [
      { mes: 'Jan', meta: 1200, real: 980, anoAnterior: 950 },
      { mes: 'Fev', meta: 1200, real: 1100, anoAnterior: 1050 },
      { mes: 'Mar', meta: 1200, real: 1250, anoAnterior: 1100 },
      { mes: 'Abr', meta: 1200, real: 1020, anoAnterior: 980 },
      { mes: 'Mai', meta: 1200, real: 1150, anoAnterior: 1080 },
      { mes: 'Jun', meta: 1200, real: 980, anoAnterior: 920 }
    ],
    dadosAcumulados: [
      { mes: 'Jan', meta: 1200, real: 980, anoAnterior: 950 },
      { mes: 'Fev', meta: 2400, real: 2080, anoAnterior: 2000 },
      { mes: 'Mar', meta: 3600, real: 3330, anoAnterior: 3100 },
      { mes: 'Abr', meta: 4800, real: 4350, anoAnterior: 4080 },
      { mes: 'Mai', meta: 6000, real: 5500, anoAnterior: 5160 },
      { mes: 'Jun', meta: 7200, real: 6480, anoAnterior: 6080 }
    ]
  },
  'itens-por-boleto': {
    nome: 'Itens por Boleto',
    formato: 'number' as const,
    dadosMensais: [
      { mes: 'Jan', meta: 2.7, real: 2.6, anoAnterior: 2.3 },
      { mes: 'Fev', meta: 2.7, real: 2.6, anoAnterior: 2.4 },
      { mes: 'Mar', meta: 2.7, real: 2.6, anoAnterior: 2.5 },
      { mes: 'Abr', meta: 2.7, real: 2.6, anoAnterior: 2.4 },
      { mes: 'Mai', meta: 2.7, real: 2.6, anoAnterior: 2.7 },
      { mes: 'Jun', meta: 2.7, real: 2.6, anoAnterior: 2.4 }
    ],
    dadosAcumulados: [
      { mes: 'Jan', meta: 2.7, real: 2.6, anoAnterior: 2.3 },
      { mes: 'Fev', meta: 2.7, real: 2.6, anoAnterior: 2.4 },
      { mes: 'Mar', meta: 2.7, real: 2.6, anoAnterior: 2.4 },
      { mes: 'Abr', meta: 2.7, real: 2.6, anoAnterior: 2.4 },
      { mes: 'Mai', meta: 2.7, real: 2.6, anoAnterior: 2.5 },
      { mes: 'Jun', meta: 2.7, real: 2.6, anoAnterior: 2.4 }
    ]
  },
  'preco-medio': {
    nome: 'Preço Médio',
    formato: 'currency' as const,
    dadosMensais: [
      { mes: 'Jan', meta: 700, real: 940, anoAnterior: 650 },
      { mes: 'Fev', meta: 700, real: 710, anoAnterior: 680 },
      { mes: 'Mar', meta: 700, real: 760, anoAnterior: 720 },
      { mes: 'Abr', meta: 700, real: 800, anoAnterior: 690 },
      { mes: 'Mai', meta: 700, real: 780, anoAnterior: 710 },
      { mes: 'Jun', meta: 700, real: 940, anoAnterior: 850 }
    ],
    dadosAcumulados: [
      { mes: 'Jan', meta: 700, real: 940, anoAnterior: 650 },
      { mes: 'Fev', meta: 700, real: 825, anoAnterior: 665 },
      { mes: 'Mar', meta: 700, real: 803, anoAnterior: 683 },
      { mes: 'Abr', meta: 700, real: 802, anoAnterior: 685 },
      { mes: 'Mai', meta: 700, real: 798, anoAnterior: 690 },
      { mes: 'Jun', meta: 700, real: 815, anoAnterior: 717 }
    ]
  }
};

interface IndicadoresProps {
  selectedIndicador?: string | null;
}

export function Indicadores({ selectedIndicador: initialIndicador }: IndicadoresProps) {
  const [periodo, setPeriodo] = useState<'mensal' | 'acumulado'>('mensal');
  const [selectedIndicador, setSelectedIndicador] = useState(initialIndicador || 'receita');
  
  // Função para determinar a cor da barra baseada na performance
  const getBarColor = (real: number, meta: number) => {
    return real >= meta ? '#10b981' : '#ef4444'; // Verde se atingiu meta, vermelho se não
  };

  const indicadorSelecionado = indicadoresData[selectedIndicador as keyof typeof indicadoresData];
  const dadosOriginais = periodo === 'mensal' ? indicadorSelecionado.dadosMensais : indicadorSelecionado.dadosAcumulados;
  const dadosAtuais = dadosOriginais[dadosOriginais.length - 1]; // Último período
  
  // Adiciona cor aos dados baseada na performance
  const dados = dadosOriginais.map(item => ({
    ...item,
    corReal: getBarColor(item.real, item.meta)
  }));

  const handleTracarPlano = () => {
    alert('Redirecionando para criação de plano de ação...');
  };

  const handleVerConsultor = () => {
    alert('Redirecionando para tela de consultores...');
  };

  const formatarTooltipValue = (value: number, name: string) => {
    const label = name === 'anoAnterior' ? 'Ano Anterior' : name === 'real' ? 'Real' : 'Meta';
    
    if (indicadorSelecionado.formato === 'currency') {
      return [
        new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        }).format(value),
        label
      ];
    }
    return [
      new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: value % 1 !== 0 ? 1 : 0,
        maximumFractionDigits: value % 1 !== 0 ? 1 : 0
      }).format(value),
      label
    ];
  };

  const formatarTickValue = (value: number) => {
    if (indicadorSelecionado.formato === 'currency') {
      return new Intl.NumberFormat('pt-BR', {
        notation: 'compact',
        compactDisplay: 'short'
      }).format(value);
    }
    return new Intl.NumberFormat('pt-BR', {
      notation: value >= 1000 ? 'compact' : 'standard',
      compactDisplay: 'short'
    }).format(value);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Filtros */}
        <FilterBarIndicadores 
          selectedIndicador={selectedIndicador}
          onIndicadorChange={setSelectedIndicador}
        />

      {/* Toggle Mensal/Acumulado */}
      <div className="flex justify-center">
        <Tabs 
          value={periodo} 
          onValueChange={(value) => setPeriodo(value as 'mensal' | 'acumulado')}
          className="w-auto"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="mensal">Mensal</TabsTrigger>
            <TabsTrigger value="acumulado">Acumulado</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Layout Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lado Esquerdo - Análise de Performance */}
        <div className="space-y-6">
          {/* Gráfico Gauge */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm" data-chart-container>
            <div className="flex justify-between items-start mb-2">
              <div></div>
              <CopyChartButton chartTitle={`${indicadorSelecionado.nome} - Desempenho Atual`} />
            </div>
            <GaugeChart
              value={dadosAtuais.real}
              max={dadosAtuais.meta}
              title={`${indicadorSelecionado.nome} - Desempenho Atual`}
              formato={indicadorSelecionado.formato}
            />
          </div>

          {/* Métricas Detalhadas */}
          <div className="space-y-4">
            <MetricasDetalhadas
              meta={dadosAtuais.meta}
              real={dadosAtuais.real}
              formato={indicadorSelecionado.formato}
            />
          </div>

          {/* Botões de Ação */}
          <div className="space-y-3">
            <Button 
              onClick={handleTracarPlano}
              size="lg"
              className="w-full bg-primary hover:bg-primary/90"
            >
              Traçar plano de ação
            </Button>
            
            <Button 
              onClick={handleVerConsultor}
              variant="outline"
              size="lg"
              className="w-full"
            >
              Ver consultor
            </Button>
          </div>
        </div>

        {/* Lado Direito - Análise Histórica */}
        <div className="space-y-6">
          {/* Gráfico de Colunas */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm" data-chart-container>
            <div className="mb-4">
              <div className="flex justify-between items-start mb-3">
                <h3>
                  {indicadorSelecionado.nome} - Evolução {periodo === 'mensal' ? 'Mensal' : 'Acumulada'}
                </h3>
                <CopyChartButton chartTitle={`${indicadorSelecionado.nome} - Evolução ${periodo === 'mensal' ? 'Mensal' : 'Acumulada'}`} />
              </div>
              
              {/* Legenda de cores */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-slate-400 rounded"></div>
                  <span>Ano Anterior</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Real (atingiu meta)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span>Real (abaixo da meta)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-1 bg-blue-600 rounded"></div>
                  <span>Meta</span>
                </div>
              </div>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dados} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis 
                    dataKey="mes" 
                    stroke="var(--muted-foreground)"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    stroke="var(--muted-foreground)"
                    tick={{ fontSize: 12 }}
                    tickFormatter={formatarTickValue}
                  />
                  <Tooltip
                    formatter={formatarTooltipValue}
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar 
                    dataKey="anoAnterior" 
                    fill="#94a3b8" 
                    name="anoAnterior"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="real" 
                    name="real"
                    radius={[4, 4, 0, 0]}
                  >
                    {dados.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.corReal} />
                    ))}
                  </Bar>
                  <ReferenceLine 
                    y={dadosAtuais.meta} 
                    stroke="#2563eb" 
                    strokeWidth={2}
                    strokeDasharray="8 4"
                    label={{ value: "Meta", position: "topRight", offset: 10 }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Análise Comparativa */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h3 className="mb-4">Análise Comparativa</h3>
            
            <div className="space-y-4">
              {/* Performance vs Meta */}
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Performance vs Meta</p>
                  <p className="text-sm text-muted-foreground">Período atual</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${dadosAtuais.real >= dadosAtuais.meta ? 'text-green-600' : 'text-red-600'}`}>
                    {((dadosAtuais.real / dadosAtuais.meta) * 100).toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {dadosAtuais.real >= dadosAtuais.meta ? 'Acima da meta' : 'Abaixo da meta'}
                  </p>
                </div>
              </div>

              {/* Performance vs Ano Anterior */}
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">vs Ano Anterior</p>
                  <p className="text-sm text-muted-foreground">Crescimento</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${dadosAtuais.real >= dadosAtuais.anoAnterior ? 'text-green-600' : 'text-red-600'}`}>
                    {dadosAtuais.real >= dadosAtuais.anoAnterior ? '+' : ''}{(((dadosAtuais.real - dadosAtuais.anoAnterior) / dadosAtuais.anoAnterior) * 100).toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {indicadorSelecionado.formato === 'currency' 
                      ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(dadosAtuais.real - dadosAtuais.anoAnterior)
                      : new Intl.NumberFormat('pt-BR', { notation: 'compact' }).format(dadosAtuais.real - dadosAtuais.anoAnterior)
                    }
                  </p>
                </div>
              </div>

              {/* Tendência */}
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Tendência</p>
                  <p className="text-sm text-muted-foreground">Últimos 3 meses</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-600">
                    {(() => {
                      const ultimos3Meses = dadosOriginais.slice(-3);
                      const crescimentoMedio = ultimos3Meses.reduce((acc, curr, idx, arr) => {
                        if (idx === 0) return 0;
                        return acc + ((curr.real - arr[idx-1].real) / arr[idx-1].real * 100);
                      }, 0) / (ultimos3Meses.length - 1);
                      return crescimentoMedio > 0 ? '↗️ Crescendo' : crescimentoMedio < 0 ? '↘️ Declinando' : '➡️ Estável';
                    })()}
                  </p>
                  <p className="text-xs text-muted-foreground">Baseado na evolução</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Informações Adicionais */}
      <div className="bg-muted/30 rounded-lg p-4">
        <p className="text-sm text-muted-foreground text-center">
          <strong>Indicador:</strong> {indicadorSelecionado.nome} • 
          <strong> Período:</strong> {periodo === 'mensal' ? 'Visão Mensal' : 'Visão Acumulada'} • 
          <strong> Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
        </p>
      </div>
    </div>
    </TooltipProvider>
  );
}