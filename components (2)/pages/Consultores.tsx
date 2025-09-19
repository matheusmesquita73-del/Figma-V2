import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { CalendarIcon, TrendingUp } from 'lucide-react';
import { CopyChartButton } from '../CopyChartButton';
import { TooltipProvider } from '../ui/tooltip';

export function Consultores() {
  const [lojaSelected, setLojaSelected] = useState('loja1');
  const [indicadorSelected, setIndicadorSelected] = useState('receita');
  const [periodoSelected, setPeriodoSelected] = useState('30 dias');
  const [dataInicio, setDataInicio] = useState('2025-08-06');
  const [dataFim, setDataFim] = useState('2025-09-05');

  // Dados base para diferentes indicadores (similar à tela de Indicadores)
  const indicadoresData = {
    receita: {
      nome: 'Receita',
      formato: 'currency' as const,
      meta: 48000
    },
    boletos: {
      nome: 'Boletos', 
      formato: 'number' as const,
      meta: 45
    },
    'boleto-medio': {
      nome: 'Boleto Médio',
      formato: 'currency' as const,
      meta: 1890
    },
    itens: {
      nome: 'Itens',
      formato: 'number' as const,
      meta: 120
    },
    'itens-por-boleto': {
      nome: 'Itens por Boleto',
      formato: 'number' as const,
      meta: 2.7
    },
    'preco-medio': {
      nome: 'Preço Médio',
      formato: 'currency' as const,
      meta: 700
    }
  };

  // Dados dos consultores por loja e indicador
  const consultoresPorLoja = {
    loja1: {
      receita: [
        {
          id: 1,
          nome: 'Maria Silva',
          valor: 45680,
          meta: 48000,
          performance: 95.2,
          clientes: 23,
          conversao: '28.5%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 2,
          nome: 'João Santos',
          valor: 38920,
          meta: 45000,
          performance: 86.5,
          clientes: 19,
          conversao: '24.2%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 3,
          nome: 'Ana Costa',
          valor: 54150,
          meta: 50000,
          performance: 108.3,
          clientes: 21,
          conversao: '26.8%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 4,
          nome: 'Pedro Oliveira',
          valor: 35600,
          meta: 42000,
          performance: 84.8,
          clientes: 16,
          conversao: '22.1%',
          status: 'Em treinamento',
          foto: '👨‍💼'
        },
        {
          id: 5,
          nome: 'Carla Mendes',
          valor: 51200,
          meta: 47000,
          performance: 108.9,
          clientes: 28,
          conversao: '31.2%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 6,
          nome: 'Roberto Lima',
          valor: 29800,
          meta: 40000,
          performance: 74.5,
          clientes: 14,
          conversao: '19.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      boletos: [
        {
          id: 1,
          nome: 'Maria Silva',
          valor: 43,
          meta: 45,
          performance: 95.6,
          clientes: 23,
          conversao: '28.5%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 2,
          nome: 'João Santos',
          valor: 38,
          meta: 45,
          performance: 84.4,
          clientes: 19,
          conversao: '24.2%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 3,
          nome: 'Ana Costa',
          valor: 49,
          meta: 45,
          performance: 108.9,
          clientes: 21,
          conversao: '26.8%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 4,
          nome: 'Pedro Oliveira',
          valor: 32,
          meta: 45,
          performance: 71.1,
          clientes: 16,
          conversao: '22.1%',
          status: 'Em treinamento',
          foto: '👨‍💼'
        },
        {
          id: 5,
          nome: 'Carla Mendes',
          valor: 52,
          meta: 45,
          performance: 115.6,
          clientes: 28,
          conversao: '31.2%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 6,
          nome: 'Roberto Lima',
          valor: 28,
          meta: 45,
          performance: 62.2,
          clientes: 14,
          conversao: '19.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      'boleto-medio': [
        {
          id: 1,
          nome: 'Maria Silva',
          valor: 1062,
          meta: 1890,
          performance: 56.2,
          clientes: 23,
          conversao: '28.5%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 2,
          nome: 'João Santos',
          valor: 1024,
          meta: 1890,
          performance: 54.2,
          clientes: 19,
          conversao: '24.2%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 3,
          nome: 'Ana Costa',
          valor: 1105,
          meta: 1890,
          performance: 58.5,
          clientes: 21,
          conversao: '26.8%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 4,
          nome: 'Pedro Oliveira',
          valor: 1113,
          meta: 1890,
          performance: 58.9,
          clientes: 16,
          conversao: '22.1%',
          status: 'Em treinamento',
          foto: '👨‍💼'
        },
        {
          id: 5,
          nome: 'Carla Mendes',
          valor: 985,
          meta: 1890,
          performance: 52.1,
          clientes: 28,
          conversao: '31.2%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 6,
          nome: 'Roberto Lima',
          valor: 1064,
          meta: 1890,
          performance: 56.3,
          clientes: 14,
          conversao: '19.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      itens: [
        {
          id: 1,
          nome: 'Maria Silva',
          valor: 125,
          meta: 120,
          performance: 104.2,
          clientes: 23,
          conversao: '28.5%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 2,
          nome: 'João Santos',
          valor: 98,
          meta: 120,
          performance: 81.7,
          clientes: 19,
          conversao: '24.2%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 3,
          nome: 'Ana Costa',
          valor: 142,
          meta: 120,
          performance: 118.3,
          clientes: 21,
          conversao: '26.8%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 4,
          nome: 'Pedro Oliveira',
          valor: 89,
          meta: 120,
          performance: 74.2,
          clientes: 16,
          conversao: '22.1%',
          status: 'Em treinamento',
          foto: '👨‍💼'
        },
        {
          id: 5,
          nome: 'Carla Mendes',
          valor: 156,
          meta: 120,
          performance: 130.0,
          clientes: 28,
          conversao: '31.2%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 6,
          nome: 'Roberto Lima',
          valor: 76,
          meta: 120,
          performance: 63.3,
          clientes: 14,
          conversao: '19.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      'itens-por-boleto': [
        {
          id: 1,
          nome: 'Maria Silva',
          valor: 2.9,
          meta: 2.7,
          performance: 107.4,
          clientes: 23,
          conversao: '28.5%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 2,
          nome: 'João Santos',
          valor: 2.6,
          meta: 2.7,
          performance: 96.3,
          clientes: 19,
          conversao: '24.2%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 3,
          nome: 'Ana Costa',
          valor: 2.9,
          meta: 2.7,
          performance: 107.4,
          clientes: 21,
          conversao: '26.8%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 4,
          nome: 'Pedro Oliveira',
          valor: 2.8,
          meta: 2.7,
          performance: 103.7,
          clientes: 16,
          conversao: '22.1%',
          status: 'Em treinamento',
          foto: '👨‍💼'
        },
        {
          id: 5,
          nome: 'Carla Mendes',
          valor: 3.0,
          meta: 2.7,
          performance: 111.1,
          clientes: 28,
          conversao: '31.2%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 6,
          nome: 'Roberto Lima',
          valor: 2.7,
          meta: 2.7,
          performance: 100.0,
          clientes: 14,
          conversao: '19.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      'preco-medio': [
        {
          id: 1,
          nome: 'Maria Silva',
          valor: 365,
          meta: 700,
          performance: 52.1,
          clientes: 23,
          conversao: '28.5%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 2,
          nome: 'João Santos',
          valor: 397,
          meta: 700,
          performance: 56.7,
          clientes: 19,
          conversao: '24.2%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 3,
          nome: 'Ana Costa',
          valor: 381,
          meta: 700,
          performance: 54.4,
          clientes: 21,
          conversao: '26.8%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 4,
          nome: 'Pedro Oliveira',
          valor: 400,
          meta: 700,
          performance: 57.1,
          clientes: 16,
          conversao: '22.1%',
          status: 'Em treinamento',
          foto: '👨‍💼'
        },
        {
          id: 5,
          nome: 'Carla Mendes',
          valor: 328,
          meta: 700,
          performance: 46.9,
          clientes: 28,
          conversao: '31.2%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 6,
          nome: 'Roberto Lima',
          valor: 392,
          meta: 700,
          performance: 56.0,
          clientes: 14,
          conversao: '19.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ]
    },
    loja2: {
      receita: [
        {
          id: 7,
          nome: 'Fernanda Souza',
          valor: 47320,
          meta: 45000,
          performance: 105.2,
          clientes: 25,
          conversao: '29.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 8,
          nome: 'Carlos Pereira',
          valor: 52800,
          meta: 50000,
          performance: 105.6,
          clientes: 31,
          conversao: '27.3%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 9,
          nome: 'Juliana Rocha',
          valor: 38450,
          meta: 42000,
          performance: 91.5,
          clientes: 18,
          conversao: '25.7%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 10,
          nome: 'Ricardo Santos',
          valor: 44600,
          meta: 48000,
          performance: 92.9,
          clientes: 22,
          conversao: '23.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      boletos: [
        {
          id: 7,
          nome: 'Fernanda Souza',
          valor: 48,
          meta: 45,
          performance: 106.7,
          clientes: 25,
          conversao: '29.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 8,
          nome: 'Carlos Pereira',
          valor: 51,
          meta: 45,
          performance: 113.3,
          clientes: 31,
          conversao: '27.3%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 9,
          nome: 'Juliana Rocha',
          valor: 39,
          meta: 45,
          performance: 86.7,
          clientes: 18,
          conversao: '25.7%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 10,
          nome: 'Ricardo Santos',
          valor: 42,
          meta: 45,
          performance: 93.3,
          clientes: 22,
          conversao: '23.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      'boleto-medio': [
        {
          id: 7,
          nome: 'Fernanda Souza',
          valor: 985,
          meta: 1890,
          performance: 52.1,
          clientes: 25,
          conversao: '29.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 8,
          nome: 'Carlos Pereira',
          valor: 1035,
          meta: 1890,
          performance: 54.8,
          clientes: 31,
          conversao: '27.3%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 9,
          nome: 'Juliana Rocha',
          valor: 985,
          meta: 1890,
          performance: 52.1,
          clientes: 18,
          conversao: '25.7%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 10,
          nome: 'Ricardo Santos',
          valor: 1062,
          meta: 1890,
          performance: 56.2,
          clientes: 22,
          conversao: '23.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      itens: [
        {
          id: 7,
          nome: 'Fernanda Souza',
          valor: 134,
          meta: 120,
          performance: 111.7,
          clientes: 25,
          conversao: '29.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 8,
          nome: 'Carlos Pereira',
          valor: 148,
          meta: 120,
          performance: 123.3,
          clientes: 31,
          conversao: '27.3%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 9,
          nome: 'Juliana Rocha',
          valor: 98,
          meta: 120,
          performance: 81.7,
          clientes: 18,
          conversao: '25.7%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 10,
          nome: 'Ricardo Santos',
          valor: 115,
          meta: 120,
          performance: 95.8,
          clientes: 22,
          conversao: '23.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      'itens-por-boleto': [
        {
          id: 7,
          nome: 'Fernanda Souza',
          valor: 2.8,
          meta: 2.7,
          performance: 103.7,
          clientes: 25,
          conversao: '29.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 8,
          nome: 'Carlos Pereira',
          valor: 2.9,
          meta: 2.7,
          performance: 107.4,
          clientes: 31,
          conversao: '27.3%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 9,
          nome: 'Juliana Rocha',
          valor: 2.5,
          meta: 2.7,
          performance: 92.6,
          clientes: 18,
          conversao: '25.7%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 10,
          nome: 'Ricardo Santos',
          valor: 2.7,
          meta: 2.7,
          performance: 100.0,
          clientes: 22,
          conversao: '23.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ],
      'preco-medio': [
        {
          id: 7,
          nome: 'Fernanda Souza',
          valor: 353,
          meta: 700,
          performance: 50.4,
          clientes: 25,
          conversao: '29.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 8,
          nome: 'Carlos Pereira',
          valor: 357,
          meta: 700,
          performance: 51.0,
          clientes: 31,
          conversao: '27.3%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 9,
          nome: 'Juliana Rocha',
          valor: 392,
          meta: 700,
          performance: 56.0,
          clientes: 18,
          conversao: '25.7%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 10,
          nome: 'Ricardo Santos',
          valor: 388,
          meta: 700,
          performance: 55.4,
          clientes: 22,
          conversao: '23.8%',
          status: 'Ativo',
          foto: '👨‍💼'
        }
      ]
    },
    loja3: {
      receita: [
        {
          id: 11,
          nome: 'Patrícia Alves',
          valor: 58200,
          meta: 55000,
          performance: 105.8,
          clientes: 34,
          conversao: '32.4%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 12,
          nome: 'Marcos Ferreira',
          valor: 41800,
          meta: 50000,
          performance: 83.6,
          clientes: 19,
          conversao: '21.9%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 13,
          nome: 'Simone Dias',
          valor: 49700,
          meta: 47000,
          performance: 105.7,
          clientes: 27,
          conversao: '30.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        }
      ],
      boletos: [
        {
          id: 11,
          nome: 'Patrícia Alves',
          valor: 52,
          meta: 45,
          performance: 115.6,
          clientes: 34,
          conversao: '32.4%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 12,
          nome: 'Marcos Ferreira',
          valor: 38,
          meta: 45,
          performance: 84.4,
          clientes: 19,
          conversao: '21.9%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 13,
          nome: 'Simone Dias',
          valor: 47,
          meta: 45,
          performance: 104.4,
          clientes: 27,
          conversao: '30.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        }
      ],
      'boleto-medio': [
        {
          id: 11,
          nome: 'Patrícia Alves',
          valor: 1119,
          meta: 1890,
          performance: 59.2,
          clientes: 34,
          conversao: '32.4%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 12,
          nome: 'Marcos Ferreira',
          valor: 1100,
          meta: 1890,
          performance: 58.2,
          clientes: 19,
          conversao: '21.9%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 13,
          nome: 'Simone Dias',
          valor: 1057,
          meta: 1890,
          performance: 55.9,
          clientes: 27,
          conversao: '30.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        }
      ],
      itens: [
        {
          id: 11,
          nome: 'Patrícia Alves',
          valor: 165,
          meta: 120,
          performance: 137.5,
          clientes: 34,
          conversao: '32.4%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 12,
          nome: 'Marcos Ferreira',
          valor: 98,
          meta: 120,
          performance: 81.7,
          clientes: 19,
          conversao: '21.9%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 13,
          nome: 'Simone Dias',
          valor: 145,
          meta: 120,
          performance: 120.8,
          clientes: 27,
          conversao: '30.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        }
      ],
      'itens-por-boleto': [
        {
          id: 11,
          nome: 'Patrícia Alves',
          valor: 3.2,
          meta: 2.7,
          performance: 118.5,
          clientes: 34,
          conversao: '32.4%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 12,
          nome: 'Marcos Ferreira',
          valor: 2.6,
          meta: 2.7,
          performance: 96.3,
          clientes: 19,
          conversao: '21.9%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 13,
          nome: 'Simone Dias',
          valor: 3.1,
          meta: 2.7,
          performance: 114.8,
          clientes: 27,
          conversao: '30.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        }
      ],
      'preco-medio': [
        {
          id: 11,
          nome: 'Patrícia Alves',
          valor: 353,
          meta: 700,
          performance: 50.4,
          clientes: 34,
          conversao: '32.4%',
          status: 'Ativo',
          foto: '👩‍💼'
        },
        {
          id: 12,
          nome: 'Marcos Ferreira',
          valor: 426,
          meta: 700,
          performance: 60.9,
          clientes: 19,
          conversao: '21.9%',
          status: 'Ativo',
          foto: '👨‍💼'
        },
        {
          id: 13,
          nome: 'Simone Dias',
          valor: 343,
          meta: 700,
          performance: 49.0,
          clientes: 27,
          conversao: '30.1%',
          status: 'Ativo',
          foto: '👩‍💼'
        }
      ]
    }
  };

  const lojas = [
    { id: 'loja1', nome: 'Loja Centro' },
    { id: 'loja2', nome: 'Loja Shopping' },
    { id: 'loja3', nome: 'Loja Norte' }
  ];

  const indicadores = [
    { id: 'receita', nome: 'Receita' },
    { id: 'boletos', nome: 'Boletos' },
    { id: 'boleto-medio', nome: 'Boleto Médio' },
    { id: 'itens', nome: 'Itens' },
    { id: 'itens-por-boleto', nome: 'Itens por Boleto' },
    { id: 'preco-medio', nome: 'Preço Médio' }
  ];

  const periodos = ['7 dias', '30 dias', '90 dias'];

  const consultores = consultoresPorLoja[lojaSelected as keyof typeof consultoresPorLoja]?.[indicadorSelected as keyof typeof consultoresPorLoja.loja1] || [];
  const indicadorInfo = indicadoresData[indicadorSelected as keyof typeof indicadoresData];

  // Preparar dados para o gráfico
  const chartData = consultores.map(consultor => ({
    nome: consultor.nome.split(' ')[0], // Apenas o primeiro nome
    valor: consultor.valor,
    meta: consultor.meta,
    performance: consultor.performance,
    acimaMeta: consultor.performance >= 100
  }));

  // Meta para linha de referência (média das metas)
  const metaMedia = consultores.length > 0 ? consultores.reduce((acc, curr) => acc + curr.meta, 0) / consultores.length : 0;

  // Estatísticas da loja selecionada
  const totalValor = consultores.reduce((acc, curr) => acc + curr.valor, 0);
  const mediaPerformance = consultores.length > 0 ? consultores.reduce((acc, curr) => acc + curr.performance, 0) / consultores.length : 0;
  const consultoresAcimaMeta = consultores.filter(c => c.performance >= 100).length;
  const mediaConversao = consultores.length > 0 ? consultores.reduce((acc, curr) => acc + parseFloat(curr.conversao), 0) / consultores.length : 0;

  // Função para formatar valores baseado no tipo de indicador
  const formatarValor = (valor: number) => {
    if (indicadorInfo?.formato === 'currency') {
      return new Intl.NumberFormat('pt-BR', { 
        style: 'currency', 
        currency: 'BRL',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(valor);
    }
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: valor % 1 !== 0 ? 1 : 0,
      maximumFractionDigits: valor % 1 !== 0 ? 1 : 0
    }).format(valor);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">

        {/* Filtros */}
      <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-6">
          {/* Indicador */}
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Indicador:</span>
            <Select value={indicadorSelected} onValueChange={setIndicadorSelected}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {indicadores.map(indicador => (
                  <SelectItem key={indicador.id} value={indicador.id}>
                    {indicador.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Período */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Período:</span>
            <div className="flex gap-1">
              {periodos.map(periodo => (
                <Button
                  key={periodo}
                  variant={periodoSelected === periodo ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPeriodoSelected(periodo)}
                  className="h-8 px-3 text-sm"
                >
                  {periodo}
                </Button>
              ))}
            </div>
          </div>

          {/* Datas */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">De:</span>
            <div className="relative">
              <Input
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
                className="w-36 h-8 text-sm pr-8"
              />
              <CalendarIcon className="w-4 h-4 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Até:</span>
            <div className="relative">
              <Input
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
                className="w-36 h-8 text-sm pr-8"
              />
              <CalendarIcon className="w-4 h-4 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Loja */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Loja:</span>
            <Select value={lojaSelected} onValueChange={setLojaSelected}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {lojas.map(loja => (
                  <SelectItem key={loja.id} value={loja.id}>
                    {loja.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm">👥</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Consultores</p>
              <p className="text-xl font-semibold text-foreground">{consultores.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🎯</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Performance Média</p>
              <p className="text-xl font-semibold text-foreground">{mediaPerformance.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">💰</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{indicadorInfo?.nome} Total</p>
              <p className="text-xl font-semibold text-foreground">
                {formatarValor(totalValor)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">📈</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Acima da Meta</p>
              <p className="text-xl font-semibold text-foreground">{consultoresAcimaMeta}/{consultores.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de Performance por Consultor */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm" data-chart-container>
        <div className="mb-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-2">{indicadorInfo?.nome} por Consultor - {lojas.find(l => l.id === lojaSelected)?.nome}</h3>
              <p className="text-sm text-muted-foreground">{indicadorInfo?.nome} vs Meta (linha vermelha representa 100% da meta)</p>
            </div>
            <CopyChartButton chartTitle={`${indicadorInfo?.nome} por Consultor - ${lojas.find(l => l.id === lojaSelected)?.nome}`} />
          </div>
        </div>
        
        <div className="h-80">
          <ChartContainer
            config={{
              valor: {
                label: indicadorInfo?.nome || "Valor",
                color: "#2563eb"
              },
              meta: {
                label: "Meta", 
                color: "#dc2626"
              }
            }}
            className="h-full w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="nome" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  tickFormatter={(value) => {
                    if (indicadorInfo?.formato === 'currency') {
                      return new Intl.NumberFormat('pt-BR', { 
                        style: 'currency', 
                        currency: 'BRL',
                        notation: 'compact',
                        maximumFractionDigits: 0
                      }).format(value);
                    }
                    return new Intl.NumberFormat('pt-BR', {
                      notation: value >= 1000 ? 'compact' : 'standard',
                      compactDisplay: 'short',
                      maximumFractionDigits: value % 1 !== 0 ? 1 : 0
                    }).format(value);
                  }}
                />
                <ChartTooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-medium text-foreground">{label}</p>
                          <p className="text-sm text-muted-foreground">
                            {indicadorInfo?.nome}: {formatarValor(data.valor)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Meta: {formatarValor(data.meta)}
                          </p>
                          <p className={`text-sm font-medium ${data.performance >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                            Performance: {data.performance.toFixed(1)}%
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine 
                  y={metaMedia} 
                  stroke="#dc2626" 
                  strokeDasharray="5 5" 
                  strokeWidth={2}
                  label={{ value: "Meta Média", position: "right" }}
                />
                <Bar dataKey="valor" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.performance >= 100 ? '#16a34a' : '#dc2626'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* Tabela Detalhada de Performance */}
      <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-medium text-foreground">Desempenho Detalhado - {lojas.find(l => l.id === lojaSelected)?.nome}</h3>
          <p className="text-sm text-muted-foreground mt-1">Performance individual de cada consultor</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-4 font-medium text-foreground">Consultor</th>
                <th className="text-left p-4 font-medium text-foreground">{indicadorInfo?.nome}</th>
                <th className="text-left p-4 font-medium text-foreground">Meta</th>
                <th className="text-left p-4 font-medium text-foreground">Performance</th>
                <th className="text-left p-4 font-medium text-foreground">Clientes</th>
                <th className="text-left p-4 font-medium text-foreground">Conversão</th>
                <th className="text-left p-4 font-medium text-foreground">Status</th>
                <th className="text-left p-4 font-medium text-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {consultores
                .sort((a, b) => b.performance - a.performance)
                .map((consultor, index) => (
                <tr key={consultor.id} className="border-b border-border hover:bg-muted/50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full">
                        <span className="text-sm font-medium text-foreground">#{index + 1}</span>
                      </div>
                      <span className="text-2xl">{consultor.foto}</span>
                      <div>
                        <p className="font-medium text-foreground">{consultor.nome}</p>
                        <p className="text-sm text-muted-foreground">Consultor de Vendas</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-foreground">{formatarValor(consultor.valor)}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-foreground">{formatarValor(consultor.meta)}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span 
                        className={`font-medium ${
                          consultor.performance >= 100 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {consultor.performance.toFixed(1)}%
                      </span>
                      <div className="w-20 h-2 bg-muted rounded-full">
                        <div 
                          className={`h-2 rounded-full ${
                            consultor.performance >= 100 ? 'bg-green-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(consultor.performance, 100)}%` }}
                        ></div>
                      </div>
                      {consultor.performance >= 100 && (
                        <span className="text-green-600 text-xs">✓</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-foreground">{consultor.clientes}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-foreground">{consultor.conversao}</p>
                  </td>
                  <td className="p-4">
                    <span 
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        consultor.status === 'Ativo' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {consultor.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="text-primary hover:underline text-sm">
                        Ver Detalhes
                      </button>
                      <button className="text-muted-foreground hover:text-foreground text-sm">
                        Editar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Análise e Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-medium mb-4 text-foreground">Top Performers - {lojas.find(l => l.id === lojaSelected)?.nome}</h3>
          <div className="space-y-4">
            {consultores
              .sort((a, b) => b.performance - a.performance)
              .slice(0, 5)
              .map((consultor, index) => (
                <div key={consultor.id} className="flex items-center gap-3">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-orange-500 text-white' :
                    'bg-muted'
                  }`}>
                    <span className="text-sm font-medium">{index + 1}</span>
                  </div>
                  <span className="text-lg">{consultor.foto}</span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{consultor.nome}</p>
                    <p className={`text-sm font-medium ${
                      consultor.performance >= 100 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {consultor.performance.toFixed(1)}% da meta
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">{formatarValor(consultor.valor)}</p>
                    {consultor.performance >= 100 && (
                      <span className="text-green-600 text-sm">🎯 Meta atingida</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-medium mb-4 text-foreground">Insights da Loja</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✅</span>
                <div>
                  <p className="font-medium text-green-800">Performance Positiva</p>
                  <p className="text-sm text-green-700">
                    {consultoresAcimaMeta} de {consultores.length} consultores atingiram ou superaram suas metas.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">📊</span>
                <div>
                  <p className="font-medium text-blue-800">Performance Média</p>
                  <p className="text-sm text-blue-700">
                    A performance média da loja é de {mediaPerformance.toFixed(1)}%.
                  </p>
                </div>
              </div>
            </div>
            
            {consultores.filter(c => c.performance < 85).length > 0 && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-0.5">⚠️</span>
                  <div>
                    <p className="font-medium text-yellow-800">Atenção Necessária</p>
                    <p className="text-sm text-yellow-700">
                      {consultores.filter(c => c.performance < 85).length} consultor(es) com performance abaixo de 85%.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">💡</span>
                <div>
                  <p className="font-medium text-purple-800">Oportunidade</p>
                  <p className="text-sm text-purple-700">
                    Taxa de conversão média: {mediaConversao.toFixed(1)}%. Explore estratégias para melhorar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </TooltipProvider>
  );
}