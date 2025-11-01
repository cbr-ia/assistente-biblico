import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (username: string, password: string) => boolean;
  onRegister: (username: string, password: string) => Promise<{success: boolean, message: string}>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onRegister }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isRegistering) {
      if (password !== confirmPassword) {
        setError('As senhas não coincidem.');
        return;
      }
      const result = await onRegister(username, password);
      if (result.success) {
        setSuccess(result.message);
        setIsRegistering(false); // Switch to login form
        setUsername('');
        setPassword('');
        setConfirmPassword('');
      } else {
        setError(result.message);
      }
    } else {
      const loggedIn = onLogin(username, password);
      if (!loggedIn) {
        setError('Nome de usuário ou senha inválidos.');
      }
    }
  };

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setSuccess('');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg animate-slide-in-fade">
        <div className="text-center">
            <div className="w-20 h-20 bg-gray-800 text-white flex items-center justify-center rounded-full font-bold text-3xl mx-auto mb-4">
              CBR
            </div>
          <h1 className="text-3xl font-bold text-gray-800">
            {isRegistering ? 'Criar Conta' : 'Assistente Virtual Bíblico'}
          </h1>
          <p className="mt-2 text-gray-600">
            {isRegistering ? 'Preencha os campos para se cadastrar.' : 'Insira suas credenciais para continuar.'}
          </p>
        </div>

        {error && <div className="p-3 text-sm text-red-700 bg-red-100 rounded-md">{error}</div>}
        {success && <div className="p-3 text-sm text-green-700 bg-green-100 rounded-md">{success}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="sr-only">Nome de usuário</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nome de usuário"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
            />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
            />
          </div>
          {isRegistering && (
             <div>
              <label htmlFor="confirmPassword" className="sr-only">Confirmar Senha</label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirmar Senha"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
              />
            </div>
          )}
          <button
            type="submit"
            disabled={!username.trim() || !password.trim()}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {isRegistering ? 'Cadastrar' : 'Entrar'}
          </button>
        </form>
        <p className="text-sm text-center text-gray-600">
          {isRegistering ? 'Já tem uma conta? ' : 'Não tem uma conta? '}
          <button onClick={toggleForm} className="font-medium text-blue-600 hover:underline">
            {isRegistering ? 'Entrar' : 'Cadastre-se'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;