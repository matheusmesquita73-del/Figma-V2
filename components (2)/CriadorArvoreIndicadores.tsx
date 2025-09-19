import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Plus, 
  TrendingUp, 
  Target, 
  BarChart3, 
  Users, 
  Trash2, 
  Move,
  Save,
  Eye
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface NovoIndicador {
  id: string;
  nome: string;
  descricao: string;
  tipo: 'principal' | 'secundario' | 'terciario' | 'quaternario';
  formato: 'currency' | 'number' | 'percentage';
  meta: number;
  paiId?: string;
  icone: string;
}

interface CriadorArvoreIndicadoresProps {
  trigger?: React.ReactNode;
  onSave?: (arvore: NovoIndicador[]) => void;
}

const iconeOptions = [
  { value: 'TrendingUp', label: 'Tendência', icon: TrendingUp },
  { value: 'Target', label: 'Alvo', icon: Target },
  { value: 'BarChart3', label: 'Gráfico', icon: BarChart3 },
  { value: 'Users', label: 'Usuários', icon: Users },
];

const tipoOptions = [
  { value: 'principal', label: 'Principal', color: 'bg-blue-100 text-blue-800' },
  { value: 'secundario', label: 'Secundário', color: 'bg-green-100 text-green-800' },
  { value: 'terciario', label: 'Terciário', color: 'bg-orange-100 text-orange-800' },
  { value: 'quaternario', label: 'Quaternário', color: 'bg-purple-100 text-purple-800' },
];

const formatoOptions = [
  { value: 'currency', label: 'Monetário (R$)' },
  { value: 'number', label: 'Numérico' },
  { value: 'percentage', label: 'Percentual (%)' },
];

export function CriadorArvoreIndicadores({ trigger, onSave }: CriadorArvoreIndicadoresProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('formulario');
  const [indicadores, setIndicadores] = useState<NovoIndicador[]>([]);
  const [currentIndicador, setCurrentIndicador] = useState<Partial<NovoIndicador>>({
    tipo: 'principal',
    formato: 'currency',
    icone: 'TrendingUp'
  });

  // Função para adicionar novo indicador
  const adicionarIndicador = () => {
    if (!currentIndicador.nome || !currentIndicador.meta) {
      toast.error('Preencha pelo menos o nome e a meta do indicador');
      return;
    }

    const novoIndicador: NovoIndicador = {
      id: `indicator_${Date.now()}`,
      nome: currentIndicador.nome || '',
      descricao: currentIndicador.descricao || '',
      tipo: currentIndicador.tipo || 'principal',
      formato: currentIndicador.formato || 'currency',
      meta: currentIndicador.meta || 0,
      paiId: currentIndicador.paiId,
      icone: currentIndicador.icone || 'TrendingUp'
    };

    setIndicadores(prev => [...prev, novoIndicador]);
    setCurrentIndicador({
      tipo: 'principal',
      formato: 'currency',
      icone: 'TrendingUp'
    });
    toast.success('Indicador adicionado com sucesso!');
  };

  // Função para remover indicador
  const removerIndicador = (id: string) => {
    setIndicadores(prev => prev.filter(ind => ind.id !== id));
    toast.success('Indicador removido');
  };

  // Função para salvar árvore
  const salvarArvore = () => {
    if (indicadores.length === 0) {
      toast.error('Adicione pelo menos um indicador à árvore');
      return;
    }

    onSave?.(indicadores);
    toast.success('Árvore de indicadores criada com sucesso!');
    setOpen(false);
    resetForm();
  };

  // Função para resetar formulário
  const resetForm = () => {
    setIndicadores([]);
    setCurrentIndicador({
      tipo: 'principal',
      formato: 'currency',
      icone: 'TrendingUp'
    });
    setActiveTab('formulario');
  };

  // Renderizar preview da árvore
  const renderPreviewArvore = () => {
    const indicadoresPrincipais = indicadores.filter(ind => !ind.paiId);
    
    const renderIndicadorNode = (indicador: NovoIndicador, nivel: number = 0) => {
      const filhos = indicadores.filter(ind => ind.paiId === indicador.id);
      const IconeComponent = iconeOptions.find(opt => opt.value === indicador.icone)?.icon || TrendingUp;
      const tipoConfig = tipoOptions.find(opt => opt.value === indicador.tipo);

      return (
        <div key={indicador.id} className="space-y-2" style={{ marginLeft: `${nivel * 20}px` }}>
          <Card className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  indicador.tipo === 'principal' ? 'bg-blue-100 text-blue-600' :
                  indicador.tipo === 'secundario' ? 'bg-green-100 text-green-600' :
                  indicador.tipo === 'terciario' ? 'bg-orange-100 text-orange-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  <IconeComponent className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium">{indicador.nome}</p>
                  <p className="text-sm text-muted-foreground">{indicador.descricao}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={tipoConfig?.color}>
                  {tipoConfig?.label}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removerIndicador(indicador.id)}
                  className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
          
          {filhos.length > 0 && (
            <div className="space-y-2">
              {filhos.map(filho => renderIndicadorNode(filho, nivel + 1))}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="space-y-4">
        {indicadoresPrincipais.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Nenhum indicador adicionado ainda</p>
            <p className="text-sm">Adicione indicadores usando o formulário</p>
          </div>
        ) : (
          indicadoresPrincipais.map(indicador => renderIndicadorNode(indicador))
        )}
      </div>
    );
  };

  // Opções de indicadores pai disponíveis
  const indicadoresPaiDisponiveis = indicadores.filter(ind => 
    ind.tipo === 'principal' || ind.tipo === 'secundario' || ind.tipo === 'terciario'
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Criar Árvore
          </Button>
        )}
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Criar Árvore de Indicadores
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="formulario" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Adicionar Indicadores
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Visualizar Árvore ({indicadores.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="formulario" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Novo Indicador</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Nome */}
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do Indicador *</Label>
                    <Input
                      id="nome"
                      placeholder="Ex: Receita Total"
                      value={currentIndicador.nome || ''}
                      onChange={(e) => setCurrentIndicador(prev => ({ ...prev, nome: e.target.value }))}
                    />
                  </div>

                  {/* Tipo */}
                  <div className="space-y-2">
                    <Label>Tipo do Indicador</Label>
                    <Select 
                      value={currentIndicador.tipo} 
                      onValueChange={(value: any) => setCurrentIndicador(prev => ({ ...prev, tipo: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {tipoOptions.map(tipo => (
                          <SelectItem key={tipo.value} value={tipo.value}>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${tipo.color.split(' ')[0]}`}></div>
                              {tipo.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Formato */}
                  <div className="space-y-2">
                    <Label>Formato</Label>
                    <Select 
                      value={currentIndicador.formato} 
                      onValueChange={(value: any) => setCurrentIndicador(prev => ({ ...prev, formato: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {formatoOptions.map(formato => (
                          <SelectItem key={formato.value} value={formato.value}>
                            {formato.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Meta */}
                  <div className="space-y-2">
                    <Label htmlFor="meta">Meta *</Label>
                    <Input
                      id="meta"
                      type="number"
                      placeholder="0"
                      value={currentIndicador.meta || ''}
                      onChange={(e) => setCurrentIndicador(prev => ({ ...prev, meta: parseFloat(e.target.value) || 0 }))}
                    />
                  </div>

                  {/* Ícone */}
                  <div className="space-y-2">
                    <Label>Ícone</Label>
                    <Select 
                      value={currentIndicador.icone} 
                      onValueChange={(value) => setCurrentIndicador(prev => ({ ...prev, icone: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {iconeOptions.map(icone => {
                          const IconComponent = icone.icon;
                          return (
                            <SelectItem key={icone.value} value={icone.value}>
                              <div className="flex items-center gap-2">
                                <IconComponent className="w-4 h-4" />
                                {icone.label}
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Indicador Pai */}
                  <div className="space-y-2">
                    <Label>Indicador Pai (opcional)</Label>
                    <Select 
                      value={currentIndicador.paiId || ''} 
                      onValueChange={(value) => setCurrentIndicador(prev => ({ ...prev, paiId: value || undefined }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o indicador pai" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Nenhum (indicador raiz)</SelectItem>
                        {indicadoresPaiDisponiveis.map(indicador => (
                          <SelectItem key={indicador.id} value={indicador.id}>
                            {indicador.nome}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Descrição */}
                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    placeholder="Descreva o que este indicador mede..."
                    value={currentIndicador.descricao || ''}
                    onChange={(e) => setCurrentIndicador(prev => ({ ...prev, descricao: e.target.value }))}
                    rows={3}
                  />
                </div>

                <Button onClick={adicionarIndicador} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar à Árvore
                </Button>
              </CardContent>
            </Card>

            {/* Lista de indicadores adicionados */}
            {indicadores.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Indicadores Adicionados ({indicadores.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {indicadores.map(indicador => {
                      const IconeComponent = iconeOptions.find(opt => opt.value === indicador.icone)?.icon || TrendingUp;
                      const tipoConfig = tipoOptions.find(opt => opt.value === indicador.tipo);
                      const pai = indicadores.find(ind => ind.id === indicador.paiId);
                      
                      return (
                        <div key={indicador.id} className="flex items-center justify-between p-2 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <IconeComponent className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-sm">{indicador.nome}</p>
                              {pai && (
                                <p className="text-xs text-muted-foreground">
                                  Filho de: {pai.nome}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={`${tipoConfig?.color} text-xs`}>
                              {tipoConfig?.label}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removerIndicador(indicador.id)}
                              className="h-6 w-6 p-0 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="preview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pré-visualização da Árvore</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="max-h-96 overflow-y-auto">
                  {renderPreviewArvore()}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Botões de ação */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={resetForm}>
              Limpar Tudo
            </Button>
            <Button onClick={salvarArvore} disabled={indicadores.length === 0}>
              <Save className="w-4 h-4 mr-2" />
              Salvar Árvore
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}