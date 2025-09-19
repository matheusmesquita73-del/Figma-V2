import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { FilterBar } from '../FilterBar';
import { CopyChartButton } from '../CopyChartButton';
import { TooltipProvider } from '../ui/tooltip';
import { TrendingUp, TrendingDown, Store, Smartphone, Globe, Users } from 'lucide-react';

// Dados de receita mensal
const receitaMensal = [
  { mes: 'Jan', receita: 920000, meta: 850000, ano_anterior: 800000 },
  { mes: 'Fev', receita: 780000, meta: 850000, ano_anterior: 750000 },
  { mes: 'Mar', receita: 950000, meta: 850000, ano_anterior: 820000 },
  { mes: 'Abr', receita: 820000, meta: 850000, ano_anterior: 780000 },
  { mes: 'Mai', receita: 890000, meta: 850000, ano_anterior: 810000 },
  { mes: 'Jun', receita: 920000, meta: 850000, ano_anterior: 850000 }
];

// Dados de receita por canal
const receitaPorCanal = [
  { canal: 'Loja Física', receita: 3200000, meta: 3000000, participacao: 52.8, icone: Store },
  { canal: 'E-commerce', receita: 1890000, meta: 2000000, participacao: 31.2, icone: Globe },
  { canal: 'Mobile App', receita: 650000, meta: 700000, participacao: 10.7, icone: Smartphone },
  { canal: 'Marketplace', receita: 320000, meta: 350000, participacao: 5.3, icone: Users }
];

// Dados de receita por marca
const receitaPorMarca = [
  { marca: 'Marca A', receita: 2100000, meta: 2000000, participacao: 34.6, cor: '#3b82f6' },
  { marca: 'Marca B', receita: 1800000, meta: 1900000, participacao: 29.7, cor: '#10b981' },
  { marca: 'Marca C', receita: 1200000, meta: 1300000, participacao: 19.8, cor: '#f59e0b' },
  { marca: 'Marca D', receita: 960000, meta: 800000, participacao: 15.9, cor: '#ef4444' }
];

export function Receita() {
  const [periodo, setPeriodo] = useState('mensal');
  
  // Cálculos para os cards principais
  const receitaAtual = receitaMensal[receitaMensal.length - 1].receita;
  const metaAtual = receitaMensal[receitaMensal.length - 1].meta;
  const receitaTotal = receitaPorCanal.reduce((acc, canal) => acc + canal.receita, 0);
  const diferencaMeta = receitaAtual - metaAtual;
  const percentualMeta = (receitaAtual / metaAtual) * 100;
  
  // Crescimento vs mês anterior
  const mesAnterior = receitaMensal[receitaMensal.length - 2]?.receita || 0;
  const crescimentoMensal = ((receitaAtual - mesAnterior) / mesAnterior) * 100;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: value >= 1000000 ? 'compact' : 'standard',
      compactDisplay: 'short'
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const handlePlanoAcao = (marca: string) => {
    alert(`Criando plano de ação para ${marca}...`);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Filtros */}
        <FilterBar />

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Receita Atual */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Atual</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold">{formatCurrency(receitaAtual)}</div>
              <div className="flex items-center pt-1">
                {crescimentoMensal >= 0 ? (
                  <TrendingUp className="h-3 w-3 text-emerald-500 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                )}
                <p className={`text-xs ${crescimentoMensal >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {crescimentoMensal >= 0 ? '+' : ''}{formatPercentage(crescimentoMensal)} vs mês anterior
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Meta do Mês */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Meta do Mês</CardTitle>
              <span className="text-muted-foreground">🎯</span>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold">{formatCurrency(metaAtual)}</div>
              <p className="text-xs text-muted-foreground pt-1">
                Meta estabelecida para junho
              </p>
            </CardContent>
          </Card>

          {/* Diferença vs Meta */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">vs Meta</CardTitle>
              <span className={diferencaMeta >= 0 ? 'text-emerald-500' : 'text-red-500'}>
                {diferencaMeta >= 0 ? '📈' : '📉'}
              </span>
            </CardHeader>
            <CardContent className="pt-0">
              <div className={`text-2xl font-bold ${diferencaMeta >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {diferencaMeta >= 0 ? '+' : ''}{formatCurrency(diferencaMeta)}
              </div>
              <p className={`text-xs pt-1 ${diferencaMeta >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {formatPercentage(percentualMeta - 100)} da meta
              </p>
            </CardContent>
          </Card>

          {/* Receita Total */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
              <span className="text-muted-foreground">💰</span>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold">{formatCurrency(receitaTotal)}</div>
              <p className="text-xs text-muted-foreground pt-1">
                Todos os canais - Acumulado
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Layout Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gráfico de Evolução da Receita */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Evolução da Receita</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Comparação com meta e ano anterior
                  </p>
                </div>
                <CopyChartButton chartTitle="Evolução da Receita" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={receitaMensal} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis 
                      dataKey="mes" 
                      stroke="var(--muted-foreground)"
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis 
                      stroke="var(--muted-foreground)"
                      tick={{ fontSize: 12 }}
                      tickFormatter={(value) => formatCurrency(value)}
                    />
                    <Tooltip
                      formatter={(value: number, name: string) => [
                        formatCurrency(value),
                        name === 'receita' ? 'Receita' : name === 'meta' ? 'Meta' : 'Ano Anterior'
                      ]}
                      contentStyle={{
                        backgroundColor: 'var(--card)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="receita" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#3b82f6' }}
                      name="receita"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="meta" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      strokeDasharray="8 4"
                      dot={{ r: 3, fill: '#10b981' }}
                      name="meta"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="ano_anterior" 
                      stroke="#94a3b8" 
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#94a3b8' }}
                      name="ano_anterior"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Receita por Canal */}
          <Card>
            <CardHeader>
              <CardTitle>Receita por Canal</CardTitle>
              <p className="text-sm text-muted-foreground">Meta x Realizado por canal</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {receitaPorCanal.map((canal) => {
                  const Icon = canal.icone;
                  const diferenca = canal.receita - canal.meta;
                  const atingiuMeta = diferenca >= 0;
                  
                  return (
                    <div key={canal.canal} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{canal.canal}</p>
                            <p className="text-sm text-muted-foreground">
                              {formatPercentage(canal.participacao)} do total
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(canal.receita)}</p>
                          <p className="text-xs text-muted-foreground">
                            Meta: {formatCurrency(canal.meta)}
                          </p>
                        </div>
                      </div>
                      
                      {/* Barra de progresso */}
                      <div className="w-full">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Realizado</span>
                          <span className={`font-medium ${atingiuMeta ? 'text-emerald-600' : 'text-red-600'}`}>
                            {((canal.receita / canal.meta) * 100).toFixed(0)}%
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              atingiuMeta ? 'bg-emerald-500' : 'bg-red-500'
                            }`}
                            style={{ 
                              width: `${Math.min((canal.receita / canal.meta) * 100, 100)}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Gráfico de Pizza - Receita por Marca */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Receita por Marca</CardTitle>
                  <p className="text-sm text-muted-foreground">Participação de cada marca</p>
                </div>
                <CopyChartButton chartTitle="Receita por Marca" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={receitaPorMarca}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="receita"
                      label={({ marca, participacao }) => `${marca} (${participacao}%)`}
                      labelLine={false}
                    >
                      {receitaPorMarca.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.cor} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [formatCurrency(value), 'Receita']}
                      contentStyle={{
                        backgroundColor: 'var(--card)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabela Receita x Meta por Canal */}
        <Card>
          <CardHeader>
            <CardTitle>Performance por Canal</CardTitle>
            <p className="text-sm text-muted-foreground">
              Acompanhe o desempenho de cada canal em relação à meta
            </p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Canal</TableHead>
                  <TableHead className="text-right">Receita</TableHead>
                  <TableHead className="text-right">Meta</TableHead>
                  <TableHead className="text-right">Diferença</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-center">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {receitaPorCanal.map((canal) => {
                  const diferenca = canal.receita - canal.meta;
                  const percentual = (canal.receita / canal.meta) * 100;
                  const atingiuMeta = diferenca >= 0;
                  const Icon = canal.icone;
                  
                  return (
                    <TableRow key={canal.canal}>
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <span>{canal.canal}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(canal.receita)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(canal.meta)}
                      </TableCell>
                      <TableCell className={`text-right font-medium ${
                        atingiuMeta ? 'text-emerald-600' : 'text-red-600'
                      }`}>
                        {atingiuMeta ? '+' : ''}{formatCurrency(diferenca)}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          variant={atingiuMeta ? 'default' : 'destructive'}
                          className={atingiuMeta ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' : ''}
                        >
                          {atingiuMeta ? `${formatPercentage(percentual - 100)}` : `${formatPercentage(percentual - 100)}`}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {!atingiuMeta && (
                          <Button
                            onClick={() => handlePlanoAcao(canal.canal)}
                            size="sm"
                            variant="outline"
                            className="text-xs"
                          >
                            Plano de Ação
                          </Button>
                        )}
                        {atingiuMeta && (
                          <span className="text-sm text-emerald-600 font-medium">✓ Meta atingida</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Tabela Receita x Meta por Marca */}
        <Card>
          <CardHeader>
            <CardTitle>Performance por Marca</CardTitle>
            <p className="text-sm text-muted-foreground">
              Acompanhe o desempenho de cada marca em relação à meta
            </p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Marca</TableHead>
                  <TableHead className="text-right">Receita</TableHead>
                  <TableHead className="text-right">Meta</TableHead>
                  <TableHead className="text-right">Diferença</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-center">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {receitaPorMarca.map((marca) => {
                  const diferenca = marca.receita - marca.meta;
                  const percentual = (marca.receita / marca.meta) * 100;
                  const atingiuMeta = diferenca >= 0;
                  
                  return (
                    <TableRow key={marca.marca}>
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: marca.cor }}
                          ></div>
                          <span>{marca.marca}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(marca.receita)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(marca.meta)}
                      </TableCell>
                      <TableCell className={`text-right font-medium ${
                        atingiuMeta ? 'text-emerald-600' : 'text-red-600'
                      }`}>
                        {atingiuMeta ? '+' : ''}{formatCurrency(diferenca)}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          variant={atingiuMeta ? 'default' : 'destructive'}
                          className={atingiuMeta ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' : ''}
                        >
                          {atingiuMeta ? `${formatPercentage(percentual - 100)}` : `${formatPercentage(percentual - 100)}`}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {!atingiuMeta && (
                          <Button
                            onClick={() => handlePlanoAcao(marca.marca)}
                            size="sm"
                            variant="outline"
                            className="text-xs"
                          >
                            Plano de Ação
                          </Button>
                        )}
                        {atingiuMeta && (
                          <span className="text-sm text-emerald-600 font-medium">✓ Meta atingida</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Informações Adicionais */}
        <div className="bg-muted/30 rounded-lg p-4">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')} • 
            <strong> Período:</strong> Janeiro a Junho 2024 • 
            <strong> Moeda:</strong> Real Brasileiro (BRL)
          </p>
        </div>
      </div>
    </TooltipProvider>
  );
}