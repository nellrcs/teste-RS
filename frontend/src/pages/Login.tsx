import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Lock, Mail, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token } = response.data;


      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));

      const user = {
        id: payload.id,
        username: email.split('@')[0],
        email: email,
        role: payload.role
      };

      login(token, user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao realizar login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-surface-container-high p-10 rounded-3xl shadow-sm border border-outline-variant transition-all hover:shadow-md">
        <div>
          <div className="flex justify-center">
            <div className="p-4 rounded-2xl bg-primary-container">
              <Lock className="h-8 w-8 text-on-primary-container" />
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-serif font-bold text-on-surface tracking-tight">
            Bem-vindo de volta
          </h2>
          <p className="mt-2 text-center text-sm text-on-surface-variant font-medium">
            Entre na sua conta Teste RS
          </p>
        </div>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-error-container p-4 rounded-2xl flex items-center space-x-3 text-on-error-container border border-error/20 animate-in slide-in-from-top-2 duration-300">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div className="relative group">
              <label className="block text-xs font-bold text-primary mb-1 ml-4 uppercase tracking-wider">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                <input
                  type="email"
                  required
                  className="block w-full pl-12 pr-4 py-3.5 bg-surface border-2 border-outline-variant text-on-surface rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-on-surface-variant/50"
                  placeholder="exemplo@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="relative group">
              <label className="block text-xs font-bold text-primary mb-1 ml-4 uppercase tracking-wider">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                <input
                  type="password"
                  required
                  className="block w-full pl-12 pr-4 py-3.5 bg-surface border-2 border-outline-variant text-on-surface rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-on-surface-variant/50"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-4 px-6 border border-transparent text-sm font-bold rounded-full text-on-primary bg-primary hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/30 disabled:opacity-50 transition-all shadow-lg hover:shadow-primary/20 active:scale-95"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                  <span>Entrando...</span>
                </div>
              ) : 'Acessar Conta'}
            </button>
          </div>

          <div className="text-center mt-6">
            <Link to="/register" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors inline-flex items-center group">
              Ainda não tem conta? <span className="ml-1 border-b-2 border-transparent group-hover:border-primary transition-all">Crie uma agora</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
