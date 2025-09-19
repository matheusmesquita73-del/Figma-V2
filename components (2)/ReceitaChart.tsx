import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Card } from './ui/card';
import { TrendingUp, Target, DollarSign } from 'lucide-react';

const dadosReceita = [
  { mes: 'Jan', receita: 680000, meta: 750000 },
  { mes: 'Fev', receita: 720000, meta: 750000 },
  { mes: 'Mar', receita: 810000, meta: 800000 },
  { mes: 'Abr', receita: 765000, meta: 800000 },
  { mes: 'Mai', receita: 850000, meta: 850000 },
  { mes: 'Jun', receita: 920000, meta: 850000 },
];

export function ReceitaChart() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCompactCurrency = (value: number) => {
    if (value >= 1000000) {
      return `R$ ${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `R$ ${(value / 1000).toFixed(0)}K`;
    }
    return formatCurrency(value);
  };

  const ultimoMes = dadosReceita[dadosReceita.length - 1];
  const receitaAtual = ultimoMes.receita;
  const metaAtual = ultimoMes.meta;
  const diferenca = receitaAtual - metaAtual;
  const percentualAlcance = (receitaAtual / metaAtual) * 100;
  const crescimentoMes = dadosReceita.length > 1 ? 
    ((receitaAtual - dadosReceita[dadosReceita.length - 2].receita) / dadosReceita[dadosReceita.length - 2].receita) * 100 : 0;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const receita = payload.find((p: any) => p.dataKey === 'receita')?.value;
      const meta = payload.find((p: any) => p.dataKey === 'meta')?.value;
      const diff = receita - meta;
      const percent = ((receita / meta) * 100).toFixed(1);
      
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-lg min-w-48">
          <p className="font-medium text-foreground mb-3">{label} 2024</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Receita:</span>
              <span className="font-medium text-emerald-600">{formatCurrency(receita)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Meta:</span>
              <span className="font-medium text-orange-600">{formatCurrency(meta)}</span>
            </div>
            <div className="border-t border-border pt-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Diferença:</span>
                <span className={`font-medium ${diff >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                  {diff >= 0 ? '+' : ''}{formatCurrency(diff)}
                </span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-muted-foreground">Alcance:</span>
                <span className={`font-medium ${percent >= '100' ? 'text-emerald-600' : 'text-red-500'}`}>
                  {percent}%
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-foreground mb-1">
          Evolução da Receita
        </h3>
        <p className="text-sm text-muted-foreground">
          Acompanhe o desempenho da receita ao longo dos últimos 6 meses
        </p>
      </div>

      {/* Cards de Números em Destaque */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Receita Atual</span>
          </div>
          <p className="text-2xl font-bold text-emerald-700">{formatCompactCurrency(receitaAtual)}</p>
          <p className="text-xs text-emerald-600 mt-1">Jun 2024</p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-700">Meta</span>
          </div>
          <p className="text-2xl font-bold text-orange-700">{formatCompactCurrency(metaAtual)}</p>
          <p className="text-xs text-orange-600 mt-1">Jun 2024</p>
        </div>

        <div className={`${diferenca >= 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'} border rounded-lg p-4`}>
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className={`h-4 w-4 ${diferenca >= 0 ? 'text-emerald-600' : 'text-red-600'}`} />
            <span className={`text-sm font-medium ${diferenca >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>Diferença</span>
          </div>
          <p className={`text-2xl font-bold ${diferenca >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
            {diferenca >= 0 ? '+' : ''}{formatCompactCurrency(diferenca)}
          </p>
          <p className={`text-xs mt-1 ${diferenca >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            vs Meta
          </p>
        </div>

        <div className={`${percentualAlcance >= 100 ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'} border rounded-lg p-4`}>
          <div className="flex items-center gap-2 mb-2">
            <Target className={`h-4 w-4 ${percentualAlcance >= 100 ? 'text-emerald-600' : 'text-red-600'}`} />
            <span className={`text-sm font-medium ${percentualAlcance >= 100 ? 'text-emerald-700' : 'text-red-700'}`}>Alcance</span>
          </div>
          <p className={`text-2xl font-bold ${percentualAlcance >= 100 ? 'text-emerald-700' : 'text-red-700'}`}>
            {percentualAlcance.toFixed(1)}%
          </p>
          <p className={`text-xs mt-1 ${percentualAlcance >= 100 ? 'text-emerald-600' : 'text-red-600'}`}>
            da meta
          </p>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dadosReceita} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="mes" 
              axisLine={false}
              tickLine={false}
              className="text-xs text-muted-foreground"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              className="text-xs text-muted-foreground"
              tickFormatter={(value) => formatCompactCurrency(value)}
              domain={['dataMin - 50000', 'dataMax + 50000']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="meta"
              stroke="#ea580c"
              strokeWidth={3}
              strokeDasharray="8 4"
              dot={{ fill: '#ea580c', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#ea580c', strokeWidth: 2 }}
              name="Meta"
            />
            <Line
              type="monotone"
              dataKey="receita"
              stroke="#059669"
              strokeWidth={4}
              dot={{ fill: '#059669', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7, stroke: '#059669', strokeWidth: 2 }}
              name="Receita"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center gap-8 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-emerald-600 rounded-full"></div>
          <span className="text-sm text-muted-foreground font-medium">Receita Realizada</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-orange-600 rounded-full" style={{ backgroundImage: 'repeating-linear-gradient(to right, #ea580c 0px, #ea580c 4px, transparent 4px, transparent 8px)' }}></div>
          <span className="text-sm text-muted-foreground font-medium">Meta</span>
        </div>
      </div>
    </Card>
  );
}