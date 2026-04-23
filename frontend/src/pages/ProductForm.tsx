import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import type { Product } from '../types';
import { Save, X, Package, AlertCircle } from 'lucide-react';

const ProductForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    stock_quantity: 0,
    active: true
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; field?: string } | null>(null);

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        try {
          const response = await api.get<Product>(`/products/${id}`);
          const { name, sku, stock_quantity, active } = response.data;
          setFormData({ name, sku, stock_quantity, active });
        } catch (err) {
          setError({ message: 'Erro ao carregar produto' });
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, formData);
      } else {
        await api.post('/products', formData);
      }
      navigate('/');
    } catch (err: any) {
      setError({
        message: err.response?.data?.message || 'Erro ao salvar produto',
        field: err.response?.data?.field
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-3 rounded-2xl bg-primary-container">
          <Package className="h-7 w-7 text-on-primary-container" />
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold text-on-surface tracking-tight">
            {isEdit ? 'Editar Produto' : 'Novo Produto'}
          </h1>
          <p className="text-sm font-medium text-on-surface-variant">Preencha os dados técnicos abaixo</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-surface-container-high shadow-sm rounded-[2.5rem] border border-outline-variant p-10 space-y-8 transition-all hover:shadow-md">
        {error && (
          <div className="bg-error-container p-4 rounded-2xl flex items-center space-x-3 text-on-error-container border border-error/20 animate-in shake duration-500">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span className="text-sm font-medium">{error.message}</span>
          </div>
        )}

        <div className="space-y-6">
          <div className="group">
            <label className="block text-xs font-bold text-primary mb-2 ml-4 uppercase tracking-widest">Nome do Produto</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="block w-full px-6 py-4 bg-surface border-2 border-outline-variant text-on-surface rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-on-surface-variant/50"
              placeholder="Ex: Teclado Mecânico RGB"
            />
          </div>

          <div className="group">
            <label className="block text-xs font-bold text-primary mb-2 ml-4 uppercase tracking-widest">SKU (Identificador Único)</label>
            <input
              type="text"
              name="sku"
              required
              value={formData.sku}
              onChange={handleChange}
              className={`block w-full px-6 py-4 bg-surface border-2 text-on-surface rounded-2xl focus:outline-none focus:ring-1 transition-all placeholder:text-on-surface-variant/50 ${
                error?.field === 'sku' ? 'border-error focus:border-error focus:ring-error' : 'border-outline-variant focus:border-primary focus:ring-primary'
              }`}
              placeholder="Ex: TEC-123-MOD"
            />
            {error?.field === 'sku' && <p className="mt-2 ml-4 text-xs font-bold text-error">Este SKU já está sendo utilizado em outro produto.</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="group">
              <label className="block text-xs font-bold text-primary mb-2 ml-4 uppercase tracking-widest">Quantidade em Estoque</label>
              <input
                type="number"
                name="stock_quantity"
                required
                min="0"
                value={formData.stock_quantity}
                onChange={handleChange}
                className="block w-full px-6 py-4 bg-surface border-2 border-outline-variant text-on-surface rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            <div className="flex items-center px-4">
              <label className="flex items-center group cursor-pointer select-none">
                <div className="relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    name="active"
                    checked={formData.active}
                    onChange={handleChange}
                    className="peer sr-only"
                  />
                  <div className="w-6 h-6 border-2 border-outline rounded-md peer-checked:border-primary peer-checked:bg-primary transition-all" />
                  <div className="absolute opacity-0 peer-checked:opacity-100 transition-opacity">
                    <Save className="h-4 w-4 text-on-primary" />
                  </div>
                </div>
                <span className="ml-4 text-base font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">Produto Ativo no Sistema</span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-8 border-t border-outline-variant/30">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center justify-center space-x-2 px-8 py-3 rounded-full border-2 border-outline-variant text-sm font-bold text-on-surface-variant hover:bg-surface-container-highest transition-all active:scale-95"
          >
            <X className="h-5 w-5" />
            <span>Cancelar</span>
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-8 py-3 bg-primary text-on-primary rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 active:scale-95 text-sm font-bold disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                <span>Salvando...</span>
              </div>
            ) : (
              <>
                <Save className="h-5 w-5" />
                <span>{isEdit ? 'Atualizar Produto' : 'Cadastrar Produto'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
