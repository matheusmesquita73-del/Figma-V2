import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { ChevronRight, ChevronDown, TrendingUp, Target, BarChart3, Users, Expand, Minimize2, Plus, Settings, Download, Upload, Filter } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

// Estrutura hierárquica dos indicadores
const arvoreIndicadores = {
  receita: {
    nome: 'Receita',
    tipo: 'principal',
    formato: 'currency' as const,
    icone: TrendingUp,
    descricao: 'Receita total gerada',
    filhos: ['boletos', 'boleto-medio'],
    meta: 5100000,
    real: 5280000,
    anoAnterior: 4810000
  },
  boletos: {
    nome: 'Boletos',
    tipo: 'secundario',
    formato: 'number' as const,
    icone: Target,
    descricao: 'Quantidade de boletos emitidos',
    filhos: ['itens', 'itens-por-boleto'],
    meta: 2700,
    real: 2490,
    anoAnterior: 2440
  },
  'boleto-medio': {
    nome: 'Boleto Médio',
    tipo: 'secundario',
    formato: 'currency' as const,
    icone: BarChart3,
    descricao: 'Valor médio por boleto',
    filhos: [],
    meta: 1890,
    real: 2121,
    anoAnterior: 1965
  },
  itens: {
    nome: 'Itens',
    tipo: 'terciario',
    formato: 'number' as const,
    icone: BarChart3,
    descricao: 'Quantidade total de itens',
    filhos: ['preco-medio'],
    meta: 7200,
    real: 6480,
    anoAnterior: 6080
  },
  'itens-por-boleto': {
    nome: 'Itens por Boleto',
    tipo: 'terciario',
    formato: 'number' as const,
    icone: Target,
    descricao: 'Média de itens por boleto',
    filhos: [],
    meta: 2.7,
    real: 2.6,
    anoAnterior: 2.4
  },
  'preco-medio': {
    nome: 'Preço Médio',
    tipo: 'quaternario',
    formato: 'currency' as const,
    icone: BarChart3,
    descricao: 'Preço médio por item',
    filhos: [],
    meta: 700,
    real: 815,
    anoAnterior: 717
  }
};

export function ArvoreIndicadores() {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['receita', 'boletos', 'itens']));
  const [selectedIndicador, setSelectedIndicador] = useState<string | null>('receita');
  const [arvoreAtual, setArvoreAtual] = useState('padrao');
  const [arvoreSalvas, setArvoreSalvas] = useState<{[key: string]: any}>({
    padrao: arvoreIndicadores
  });

  // Função para toggle de expansão dos nós
  const toggleExpanded = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  // Função para expandir todos os nós
  const expandirTodos = () => {
    const todosOsNos = new Set(Object.keys(arvoreIndicadoresAtual));
    setExpandedNodes(todosOsNos);
  };

  // Função para colapsar todos os nós
  const colapsarTodos = () => {
    setExpandedNodes(new Set());
  };

  // Função para obter a cor do status baseada na performance
  const getStatusColor = (real: number, meta: number) => {
    const performance = (real / meta) * 100;
    if (performance >= 100) return 'text-green-600 bg-green-50 border-green-200';
    if (performance >= 80) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  // Função para obter ícone de performance
  const getPerformanceIcon = (real: number, meta: number) => {
    const performance = (real / meta) * 100;
    if (performance >= 100) return '✅';
    if (performance >= 80) return '⚠️';
    return '❌';
  };

  // Estado para filtros
  const [filtros, setFiltros] = useState({
    tipo: 'all',
    status: 'all',
    busca: ''
  });

  // Estado para criação de indicador
  const [novoIndicador, setNovoIndicador] = useState({
    nome: '',
    tipo: 'secundario',
    formato: 'number',
    descricao: '',
    meta: 0,
    paiId: 'none'
  });

  // Função para adicionar novo indicador
  const handleAdicionarIndicador = () => {
    if (!novoIndicador.nome || !novoIndicador.descricao || !novoIndicador.meta) {
      toast.error('Preencha todos os campos obrigatórios!');
      return;
    }

    const novoId = `indicador_${Date.now()}`;
    const arvoreAtualizada = { ...arvoreIndicadoresAtual };
    
    // Adiciona o novo indicador
    arvoreAtualizada[novoId] = {
      nome: novoIndicador.nome,
      tipo: novoIndicador.tipo as any,
      formato: novoIndicador.formato as any,
      icone: TrendingUp,
      descricao: novoIndicador.descricao,
      filhos: [],
      meta: novoIndicador.meta,
      real: novoIndicador.meta * 0.8, // Valor simulado
      anoAnterior: novoIndicador.meta * 0.7 // Valor simulado
    };

    // Se tem pai, adiciona como filho
    if (novoIndicador.paiId && novoIndicador.paiId !== 'none' && arvoreAtualizada[novoIndicador.paiId]) {
      arvoreAtualizada[novoIndicador.paiId].filhos.push(novoId);
    }

    setArvoreSalvas(prev => ({
      ...prev,
      [arvoreAtual]: arvoreAtualizada
    }));

    // Limpa o formulário
    setNovoIndicador({
      nome: '',
      tipo: 'secundario',
      formato: 'number',
      descricao: '',
      meta: 0,
      paiId: 'none'
    });

    toast.success('Indicador adicionado com sucesso!');
  };

  // Função para exportar árvore
  const exportarArvore = () => {
    const arvoreData = {
      nome: arvoreAtual,
      dados: arvoreSalvas[arvoreAtual],
      dataExportacao: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(arvoreData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arvore-indicadores-${arvoreAtual}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Árvore exportada com sucesso!');
  };

  // Atalhos de teclado para expansão/contração
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Ctrl/Cmd + E: Expandir todos
      if ((event.ctrlKey || event.metaKey) && event.key === 'e') {
        event.preventDefault();
        expandirTodos();
      }
      // Ctrl/Cmd + R: Colapsar todos  
      if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
        event.preventDefault();
        colapsarTodos();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [expandedNodes]);

  // Renderiza um nó da árvore no formato horizontal
  const renderTreeNode = (nodeId: string, nivel: number = 0) => {
    const indicador = arvoreIndicadoresAtual[nodeId as keyof typeof arvoreIndicadoresAtual];
    const hasChildren = indicador.filhos.length > 0;
    const isExpanded = expandedNodes.has(nodeId);
    const isSelected = selectedIndicador === nodeId;
    
    const performance = (indicador.real / indicador.meta) * 100;
    const Icon = indicador.icone;

    return (
      <div key={nodeId} className="flex items-start gap-6">
        {/* Container do nó */}
        <div className="flex flex-col items-center">
          {/* Card do indicador */}
          <div 
            className={`
              relative w-64 p-4 rounded-lg border cursor-pointer transition-all bg-white shadow-sm
              ${isSelected 
                ? 'border-primary shadow-md ring-1 ring-primary/20' 
                : 'border-border hover:shadow-md'
              }
            `}
            onClick={() => setSelectedIndicador(nodeId)}
          >
            {/* Cabeçalho com ícone e nome */}
            <div className="flex items-center gap-3 mb-3">
              <div className={`
                flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                ${indicador.tipo === 'principal' ? 'bg-blue-100 text-blue-600' :
                  indicador.tipo === 'secundario' ? 'bg-green-100 text-green-600' :
                  indicador.tipo === 'terciario' ? 'bg-orange-100 text-orange-600' :
                  'bg-purple-100 text-purple-600'}
              `}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{indicador.nome}</p>
                <p className="text-xs text-muted-foreground truncate">{indicador.descricao}</p>
              </div>
            </div>
            
            {/* Barra de progresso */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Performance</span>
                <span className={`text-xs font-medium ${performance >= 100 ? 'text-green-600' : performance >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {performance.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    performance >= 100 ? 'bg-green-500' : performance >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(performance, 100)}%` }}
                ></div>
              </div>
            </div>
            
            {/* Métricas */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Real:</span>
                <div className="font-medium">
                  {indicador.formato === 'currency' 
                    ? new Intl.NumberFormat('pt-BR', { 
                        style: 'currency', 
                        currency: 'BRL', 
                        notation: 'compact',
                        maximumFractionDigits: 1 
                      }).format(indicador.real)
                    : new Intl.NumberFormat('pt-BR', { 
                        notation: 'compact',
                        maximumFractionDigits: 1 
                      }).format(indicador.real)
                  }
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Meta:</span>
                <div className="font-medium">
                  {indicador.formato === 'currency' 
                    ? new Intl.NumberFormat('pt-BR', { 
                        style: 'currency', 
                        currency: 'BRL', 
                        notation: 'compact',
                        maximumFractionDigits: 1 
                      }).format(indicador.meta)
                    : new Intl.NumberFormat('pt-BR', { 
                        notation: 'compact',
                        maximumFractionDigits: 1 
                      }).format(indicador.meta)
                  }
                </div>
              </div>
            </div>

            {/* Botão de expansão */}
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpanded(nodeId);
                }}
                className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-border rounded-full flex items-center justify-center hover:bg-muted transition-colors shadow-sm"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            )}
          </div>

          {/* Linha conectora para filhos */}
          {hasChildren && isExpanded && (
            <div className="w-0.5 h-6 bg-border mt-2"></div>
          )}
        </div>
        
        {/* Filhos expandidos horizontalmente */}
        {hasChildren && isExpanded && (
          <div className="flex flex-col gap-6 pt-4 relative">
            {/* Linha horizontal conectora */}
            <div className="absolute left-0 top-8 w-6 h-0.5 bg-border -translate-x-6"></div>
            
            {indicador.filhos.map((filhoId, index) => (
              <div key={filhoId} className="relative">
                {/* Linha vertical para conectar ao filho */}
                {index > 0 && (
                  <div className="absolute -left-6 -top-6 w-0.5 h-6 bg-border"></div>
                )}
                {renderTreeNode(filhoId, nivel + 1)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Obtém a árvore atual
  const arvoreIndicadoresAtual = arvoreSalvas[arvoreAtual] || arvoreIndicadores;

  // Calcula estatísticas da árvore
  const totalIndicadores = Object.keys(arvoreIndicadoresAtual).length;
  const nosComFilhos = Object.keys(arvoreIndicadoresAtual).filter(key => 
    arvoreIndicadoresAtual[key as keyof typeof arvoreIndicadoresAtual].filhos.length > 0
  ).length;
  const indicadoresAcimaMeta = Object.values(arvoreIndicadoresAtual).filter(ind => ind.real >= ind.meta).length;

  return (
    <div className="space-y-6">
      {/* Filtros no topo */}
      <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Label className="text-sm font-medium">Forecast Bias</Label>
            <Select value={filtros.tipo} onValueChange={(value) => setFiltros(prev => ({ ...prev, tipo: value }))}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="Accurate (5% to -5%)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="accurate">Accurate (5% to -5%)</SelectItem>
                <SelectItem value="consistent">Consistent</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Plant</Label>
            <Select value={filtros.status} onValueChange={(value) => setFiltros(prev => ({ ...prev, status: value }))}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="#0288" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="0288">#0288</SelectItem>
                <SelectItem value="0048">#0048</SelectItem>
                <SelectItem value="0477">#0477</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Product Type</Label>
            <Select>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="Cardiovascular" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                <SelectItem value="neurological">Neurological</SelectItem>
                <SelectItem value="monitoring">Patient Monitoring</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Distribution Center</Label>
            <Select>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="a">Distribution Center A</SelectItem>
                <SelectItem value="d">Distribution Center D</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Cabeçalho com controles */}
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={expandirTodos}
            className="h-9 px-3 text-sm"
            title="Expandir Todos os Nós (Ctrl+E)"
            disabled={expandedNodes.size === nosComFilhos}
          >
            <Expand className="w-4 h-4 mr-2" />
            Expandir Todos
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={colapsarTodos}
            className="h-9 px-3 text-sm"
            title="Colapsar Todos os Nós (Ctrl+R)"
            disabled={expandedNodes.size === 0}
          >
            <Minimize2 className="w-4 h-4 mr-2" />
            Colapsar Todos
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportarArvore}
            className="h-9 px-3 text-sm"
            title="Exportar Árvore Atual"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          
          {/* Modal para criar novo indicador */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="default"
                size="sm"
                className="h-9 px-3 text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Criar Indicador
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Criar Novo Indicador</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="nome">Nome do Indicador</Label>
                  <Input
                    id="nome"
                    value={novoIndicador.nome}
                    onChange={(e) => setNovoIndicador(prev => ({ ...prev, nome: e.target.value }))}
                    placeholder="Ex: Vendas Online"
                  />
                </div>
                
                <div>
                  <Label htmlFor="descricao">Descrição</Label>
                  <Input
                    id="descricao"
                    value={novoIndicador.descricao}
                    onChange={(e) => setNovoIndicador(prev => ({ ...prev, descricao: e.target.value }))}
                    placeholder="Breve descrição do indicador"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tipo">Tipo</Label>
                    <Select value={novoIndicador.tipo} onValueChange={(value) => setNovoIndicador(prev => ({ ...prev, tipo: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Principal</SelectItem>
                        <SelectItem value="secundario">Secundário</SelectItem>
                        <SelectItem value="terciario">Terciário</SelectItem>
                        <SelectItem value="quaternario">Quaternário</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="formato">Formato</Label>
                    <Select value={novoIndicador.formato} onValueChange={(value) => setNovoIndicador(prev => ({ ...prev, formato: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="number">Número</SelectItem>
                        <SelectItem value="currency">Moeda</SelectItem>
                        <SelectItem value="percentage">Percentual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="meta">Meta</Label>
                  <Input
                    id="meta"
                    type="number"
                    value={novoIndicador.meta}
                    onChange={(e) => setNovoIndicador(prev => ({ ...prev, meta: Number(e.target.value) }))}
                    placeholder="0"
                  />
                </div>
                
                <div>
                  <Label htmlFor="pai">Indicador Pai (opcional)</Label>
                  <Select value={novoIndicador.paiId} onValueChange={(value) => setNovoIndicador(prev => ({ ...prev, paiId: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um indicador pai" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Nenhum (Indicador raiz)</SelectItem>
                      {Object.keys(arvoreIndicadoresAtual).map(key => (
                        <SelectItem key={key} value={key}>
                          {arvoreIndicadoresAtual[key as keyof typeof arvoreIndicadoresAtual].nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button onClick={handleAdicionarIndicador} className="w-full">
                  Criar Indicador
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Seletor de Árvore */}
      {Object.keys(arvoreSalvas).length > 1 && (
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium mb-2">Árvores Disponíveis</h3>
              <p className="text-sm text-muted-foreground">Selecione a árvore de indicadores para visualizar</p>
            </div>
            <div className="flex items-center gap-2">
              {Object.keys(arvoreSalvas).map(nomeArvore => (
                <Button
                  key={nomeArvore}
                  variant={arvoreAtual === nomeArvore ? "default" : "outline"}
                  size="sm"
                  onClick={() => setArvoreAtual(nomeArvore)}
                  className="capitalize"
                >
                  {nomeArvore === 'padrao' ? 'Padrão' : `Árvore ${nomeArvore.split('_')[1]?.slice(-4) || ''}`}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Estatísticas da Árvore */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total de Indicadores</p>
              <p className="text-xl font-medium">{totalIndicadores}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Acima da Meta</p>
              <p className="text-xl font-medium text-green-600">{indicadoresAcimaMeta}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <ChevronDown className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nós Expandidos</p>
              <p className="text-xl font-medium">{expandedNodes.size}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Performance Média</p>
              <p className="text-xl font-medium">
                {(Object.values(arvoreIndicadoresAtual).reduce((acc, ind) => acc + (ind.real / ind.meta * 100), 0) / totalIndicadores).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Árvore Principal - Layout Horizontal */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm overflow-x-auto">
        <div className="min-w-max">
          {Object.keys(arvoreIndicadoresAtual).length > 0 ? (
            <div className="space-y-8">
              {Object.keys(arvoreIndicadoresAtual).filter(key => 
                !Object.values(arvoreIndicadoresAtual).some(ind => ind.filhos.includes(key))
              ).map(rootKey => (
                <div key={rootKey} className="flex items-start">
                  {renderTreeNode(rootKey)}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Nenhuma árvore disponível</p>
              <p className="text-sm">Crie novos indicadores para começar</p>
            </div>
          )}
        </div>
      </div>

      {/* Análise de Decomposição */}
      {selectedIndicador && arvoreIndicadoresAtual[selectedIndicador as keyof typeof arvoreIndicadoresAtual] && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Análise de Contribuição */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-medium mb-4 text-foreground">
              Análise de Decomposição - {arvoreIndicadoresAtual[selectedIndicador as keyof typeof arvoreIndicadoresAtual].nome}
            </h3>
            <div className="space-y-4">
              {arvoreIndicadoresAtual[selectedIndicador as keyof typeof arvoreIndicadoresAtual].filhos.map(filhoId => {
                const filho = arvoreIndicadoresAtual[filhoId as keyof typeof arvoreIndicadoresAtual];
                const performance = (filho.real / filho.meta) * 100;
                
                return (
                  <div key={filhoId} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center
                        ${filho.tipo === 'secundario' ? 'bg-green-100 text-green-600' :
                          filho.tipo === 'terciario' ? 'bg-orange-100 text-orange-600' :
                          'bg-purple-100 text-purple-600'}
                      `}>
                        <filho.icone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{filho.nome}</p>
                        <p className="text-sm text-muted-foreground">{filho.descricao}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${performance >= 100 ? 'text-green-600' : performance >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {performance.toFixed(1)}%
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {filho.formato === 'currency' 
                          ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(filho.real)
                          : new Intl.NumberFormat('pt-BR', { notation: 'compact' }).format(filho.real)
                        }
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Insights e Recomendações */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-medium mb-4 text-foreground">Insights e Recomendações</h3>
            <div className="space-y-4">
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✅</span>
                  <div>
                    <p className="text-sm font-medium text-green-800">Indicador Positivo</p>
                    <p className="text-xs text-green-700 mt-1">
                      {indicadoresAcimaMeta} de {totalIndicadores} indicadores estão acima da meta estabelecida.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">💡</span>
                  <div>
                    <p className="text-sm font-medium text-blue-800">Oportunidade</p>
                    <p className="text-xs text-blue-700 mt-1">
                      Identifique os indicadores de menor performance para criar planos de ação direcionados.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-0.5">⚠️</span>
                  <div>
                    <p className="text-sm font-medium text-yellow-800">Monitoramento</p>
                    <p className="text-xs text-yellow-700 mt-1">
                      Acompanhe regularmente a evolução dos indicadores para identificar tendências.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legenda e Atalhos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Legenda */}
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <h3 className="font-medium text-foreground mb-3">Legenda</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-100"></div>
              <span className="text-muted-foreground">Principal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-100"></div>
              <span className="text-muted-foreground">Secundário</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-100"></div>
              <span className="text-muted-foreground">Terciário</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-purple-100"></div>
              <span className="text-muted-foreground">Quaternário</span>
            </div>
          </div>
        </div>

        {/* Atalhos de Teclado */}
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <h3 className="font-medium text-foreground mb-3">Atalhos de Teclado</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Expandir todos</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs">Ctrl+E</kbd>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Colapsar todos</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs">Ctrl+R</kbd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}