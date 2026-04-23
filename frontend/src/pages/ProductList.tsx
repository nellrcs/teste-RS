import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import type { Product, PaginatedResponse } from '../types';
import { 
  Plus, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  Package, 
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';

const ProductList: React.FC = () => {
  const [data, setData] = useState<PaginatedResponse<Product> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAdmin } = useAuth();

  const page = parseInt(searchParams.get('page') || '1');
  const limit = 10;
  const showInactive = searchParams.get('show_inactive') === 'true';

  // useCallback: Memoriza a função de busca para ser usada como dependência estável em useEffect
  // ou passada para componentes filhos sem causar re-renderizações desnecessárias.
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get<PaginatedResponse<Product>>('/products', {
        params: { page, limit, show_inactive: showInactive }
      });
      setData(response.data);
    } catch (err: any) {
      setError('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  }, [page, showInactive]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto? (Soft Delete)')) return;
    
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert('Erro ao excluir produto');
    }
  };

  const toggleInactive = () => {
    setSearchParams(prev => {
      prev.set('show_inactive', String(!showInactive));
      prev.set('page', '1');
      return prev;
    });
  };

  // useMemo: Memoriza os metadados de paginação calculados.
  // Evita re-cálculos pesados caso a renderização ocorra por outros motivos (ex: state de UI).
  const paginationInfo = useMemo(() => {
    if (!data) return null;
    return {
      total: data.total,
      totalPages: data.total_pages,
      hasPrev: page > 1,
      hasNext: page < data.total_pages
    };
  }, [data, page]);

  if (loading && !data) return <div className="text-center py-20">Carregando...</div>;
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold text-on-surface tracking-tight">Produtos</h1>
          <p className="text-sm font-medium text-on-surface-variant mt-1">Gerencie seu catálogo com eficiência</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && (
            <>
              <button
                onClick={toggleInactive}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-full border-2 text-sm font-bold transition-all active:scale-95 ${
                  showInactive 
                    ? 'bg-secondary-container border-secondary-container text-on-secondary-container shadow-md' 
                    : 'bg-surface border-outline-variant text-on-surface-variant hover:border-secondary hover:text-secondary'
                }`}
              >
                {showInactive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <span>{showInactive ? 'Exibindo Inativos' : 'Ver Inativos'}</span>
              </button>
              <Link
                to="/products/new"
                className="flex items-center space-x-2 px-6 py-2.5 bg-primary text-on-primary rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 active:scale-95 text-sm font-bold"
              >
                <Plus className="h-5 w-5" />
                <span>Novo Produto</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-error-container p-4 rounded-2xl flex items-center space-x-3 text-on-error-container border border-error/20 animate-bounce">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      <div className="bg-surface-container-low rounded-[2rem] overflow-hidden border border-outline-variant shadow-sm transition-all hover:shadow-md">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-surface-container-high">
                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Produto</th>
                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">SKU</th>
                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Estoque</th>
                <th className="px-8 py-5 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-right text-xs font-bold text-on-surface-variant uppercase tracking-widest">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {data?.items.map((product) => (
                <tr key={product.id} className="hover:bg-primary/5 transition-colors group">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-12 w-12 flex-shrink-0 bg-surface-container-highest rounded-2xl flex items-center justify-center group-hover:bg-primary-container transition-colors duration-300">
                        <Package className="h-6 w-6 text-on-surface-variant group-hover:text-on-primary-container" />
                      </div>
                      <div className="ml-4">
                        <div className="text-base font-bold text-on-surface group-hover:text-primary transition-colors">{product.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className="text-sm font-mono font-medium text-on-surface-variant bg-surface-container px-3 py-1 rounded-lg border border-outline-variant/50">{product.sku}</span>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className={`text-base font-bold px-3 py-1 rounded-full ${
                      product.stock_quantity <= 5 
                        ? 'bg-error-container text-on-error-container' 
                        : 'bg-secondary-container text-on-secondary-container'
                    }`}>
                      {product.stock_quantity}
                    </span>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className={`px-4 py-1.5 inline-flex text-xs font-bold rounded-full border-2 ${
                      product.active 
                        ? 'bg-primary/10 border-primary/20 text-primary' 
                        : 'bg-surface-variant border-outline-variant text-on-surface-variant'
                    }`}>
                      {product.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
                    {isAdmin ? (
                      <div className="flex justify-end space-x-2">
                        <Link 
                          to={`/products/edit/${product.id}`} 
                          className="p-2 rounded-full text-secondary hover:bg-secondary-container hover:text-on-secondary-container transition-all active:scale-90"
                          title="Editar"
                        >
                          <Edit className="h-5 w-5" />
                        </Link>
                        <button 
                          onClick={() => handleDelete(product.id)} 
                          className="p-2 rounded-full text-error hover:bg-error-container hover:text-on-error-container transition-all active:scale-90"
                          title="Excluir"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-on-surface-variant/50 text-xs font-medium italic">Visualização</span>
                    )}
                  </td>
                </tr>
              ))}
              {data?.items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-on-surface-variant italic font-medium bg-surface/50">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {paginationInfo && paginationInfo.totalPages > 1 && (
        <div className="flex items-center justify-between bg-surface-container-high px-8 py-5 rounded-[2rem] border border-outline-variant shadow-sm">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              disabled={!paginationInfo.hasPrev}
              onClick={() => setSearchParams({ page: String(page - 1), show_inactive: String(showInactive) })}
              className="relative inline-flex items-center px-6 py-2.5 rounded-full bg-surface border-2 border-outline-variant text-sm font-bold text-on-surface-variant hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              Anterior
            </button>
            <button
              disabled={!paginationInfo.hasNext}
              onClick={() => setSearchParams({ page: String(page + 1), show_inactive: String(showInactive) })}
              className="ml-3 relative inline-flex items-center px-6 py-2.5 rounded-full bg-surface border-2 border-outline-variant text-sm font-bold text-on-surface-variant hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              Próximo
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-on-surface-variant">
                Página <span className="text-primary font-bold">{page}</span> de <span className="text-primary font-bold">{paginationInfo.totalPages}</span>
                <span className="mx-2 text-outline">•</span>
                Total de <span className="text-on-surface font-bold">{paginationInfo.total}</span> itens
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex items-center space-x-2">
                <button
                  disabled={!paginationInfo.hasPrev}
                  onClick={() => setSearchParams({ page: String(page - 1), show_inactive: String(showInactive) })}
                  className="p-3 rounded-full bg-surface border-2 border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-all active:scale-90"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex space-x-1">
                  {[...Array(paginationInfo.totalPages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setSearchParams({ page: String(i + 1), show_inactive: String(showInactive) })}
                      className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${
                        page === i + 1 
                          ? 'bg-primary text-on-primary shadow-md' 
                          : 'bg-surface border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  disabled={!paginationInfo.hasNext}
                  onClick={() => setSearchParams({ page: String(page + 1), show_inactive: String(showInactive) })}
                  className="p-3 rounded-full bg-surface border-2 border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-all active:scale-90"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
