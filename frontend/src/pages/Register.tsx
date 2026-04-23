import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Lock, Mail, User as UserIcon, AlertCircle, CheckCircle } from 'lucide-react';

const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await api.post('/auth/register', { username, email, password, role });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao realizar registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-surface-container-high p-10 rounded-3xl shadow-sm border border-outline-variant transition-all hover:shadow-md">
        <div>
          <div className="flex justify-center">
            <div className="p-4 rounded-2xl bg-secondary-container">
              <UserIcon className="h-8 w-8 text-on-secondary-container" />
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-serif font-bold text-on-surface tracking-tight">
            Crie sua conta
          </h2>
          <p className="mt-2 text-center text-sm text-on-surface-variant font-medium">
            Junte-se à plataforma Teste RS
          </p>
        </div>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-error-container p-4 rounded-2xl flex items-center space-x-3 text-on-error-container border border-error/20 animate-in slide-in-from-top-2 duration-300">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}
          {success && (
            <div className="bg-primary-container p-4 rounded-2xl flex items-center space-x-3 text-on-primary-container border border-primary/20 animate-in slide-in-from-top-2 duration-300">
              <CheckCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm font-medium">Conta criada com sucesso!</span>
            </div>
          )}
          
          <div className="space-y-4">
            <div className="relative group">
              <label className="block text-xs font-bold text-primary mb-1 ml-4 uppercase tracking-wider">Usuário</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  required
                  className="block w-full pl-12 pr-4 py-3.5 bg-surface border-2 border-outline-variant text-on-surface rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-on-surface-variant/50"
                  placeholder="Seu nome de usuário"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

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

          <div className="bg-surface-container rounded-2xl p-4 border border-outline-variant">
            <label className="block text-xs font-bold text-secondary mb-3 uppercase tracking-wider">Tipo de Acesso</label>
            <div className="flex space-x-6">
              <label className="flex items-center group cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <input
                    type="radio"
                    className="peer sr-only"
                    name="role"
                    value="user"
                    checked={role === 'user'}
                    onChange={() => setRole('user')}
                  />
                  <div className="w-5 h-5 border-2 border-outline rounded-full peer-checked:border-primary peer-checked:bg-primary transition-all" />
                  <div className="absolute w-2 h-2 bg-on-primary rounded-full opacity-0 peer-checked:opacity-100 transition-opacity" />
                </div>
                <span className="ml-3 text-sm font-medium text-on-surface-variant group-hover:text-on-surface transition-colors">Padrão</span>
              </label>
              <label className="flex items-center group cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <input
                    type="radio"
                    className="peer sr-only"
                    name="role"
                    value="admin"
                    checked={role === 'admin'}
                    onChange={() => setRole('admin')}
                  />
                  <div className="w-5 h-5 border-2 border-outline rounded-full peer-checked:border-primary peer-checked:bg-primary transition-all" />
                  <div className="absolute w-2 h-2 bg-on-primary rounded-full opacity-0 peer-checked:opacity-100 transition-opacity" />
                </div>
                <span className="ml-3 text-sm font-medium text-on-surface-variant group-hover:text-on-surface transition-colors">Administrador</span>
              </label>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || success}
              className="group relative w-full flex justify-center py-4 px-6 border border-transparent text-sm font-bold rounded-full text-on-primary bg-primary hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/30 disabled:opacity-50 transition-all shadow-lg hover:shadow-primary/20 active:scale-95"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                  <span>Registrando...</span>
                </div>
              ) : 'Criar minha conta'}
            </button>
          </div>

          <div className="text-center mt-6">
            <Link to="/login" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors inline-flex items-center group">
              Já possui conta? <span className="ml-1 border-b-2 border-transparent group-hover:border-primary transition-all">Faça login agora</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
