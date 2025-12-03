import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Copy, Check } from 'lucide-react';

/**
 * GREEN-API Integration Platform
 * 
 * Макет согласно требованиям:
 * - Левая колонка: поля ввода и кнопки методов
 * - Правая колонка: вывод результатов
 * - Простой, чистый интерфейс
 */

interface ApiResponse {
  method: string;
  timestamp: string;
  status: 'success' | 'error' | 'loading';
  data?: unknown;
  error?: string;
}

export default function Home() {
  const [idInstance, setIdInstance] = useState('');
  const [apiToken, setApiToken] = useState('');
  const [responses, setResponses] = useState<ApiResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const baseUrl = 'https://api.green-api.com';

  const makeApiCall = async (method: string, payload?: Record<string, unknown>) => {
    if (!idInstance || !apiToken) {
      alert('Пожалуйста, введите idInstance и ApiTokenInstance');
      return;
    }

    setLoading(true);
    const timestamp = new Date().toLocaleTimeString('ru-RU', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });

    try {
      const url = `${baseUrl}/waInstance${idInstance}/${method}/${apiToken}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload || {}),
      });

      const data = await response.json();

      const newResponse: ApiResponse = {
        method,
        timestamp,
        status: response.ok ? 'success' : 'error',
        data: response.ok ? data : undefined,
        error: !response.ok ? JSON.stringify(data) : undefined,
      };

      setResponses([newResponse, ...responses]);
    } catch (error) {
      const newResponse: ApiResponse = {
        method,
        timestamp,
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
      setResponses([newResponse, ...responses]);
    } finally {
      setLoading(false);
    }
  };

  const handleGetSettings = () => makeApiCall('getSettings');
  const handleGetStateInstance = () => makeApiCall('getStateInstance');
  const handleSendMessage = () => {
    const phoneNumber = prompt('Введите номер телефона (с кодом страны, например 79991234567):');
    if (phoneNumber) {
      makeApiCall('sendMessage', {
        chatId: `${phoneNumber}@c.us`,
        message: 'Тестовое сообщение от GREEN-API Integration Platform',
      });
    }
  };

  const handleSendFileByUrl = () => {
    const fileUrl = prompt('Введите URL файла:');
    const phoneNumber = prompt('Введите номер телефона (с кодом страны, например 79991234567):');
    if (fileUrl && phoneNumber) {
      makeApiCall('sendFileByUrl', {
        chatId: `${phoneNumber}@c.us`,
        urlFile: fileUrl,
        fileName: 'document.pdf',
      });
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Main Content - Two Column Layout */}
      <div className="flex h-screen">
        {/* Left Column - Input Form */}
        <div className="w-1/2 border-r border-gray-300 p-8 overflow-y-auto bg-gray-50">
          <div className="space-y-6">
            {/* idInstance Field */}
            <div>
              <Input
                type="text"
                placeholder="idInstance"
                value={idInstance}
                onChange={(e) => setIdInstance(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* ApiTokenInstance Field */}
            <div>
              <Input
                type="password"
                placeholder="ApiTokenInstance"
                value={apiToken}
                onChange={(e) => setApiToken(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Spacer */}
            <div className="h-4"></div>

            {/* getSettings Button */}
            <button
              onClick={handleGetSettings}
              disabled={loading}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-100 disabled:opacity-50 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 inline mr-2 animate-spin" /> : null}
              getSettings
            </button>

            {/* getStateInstance Button */}
            <button
              onClick={handleGetStateInstance}
              disabled={loading}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-100 disabled:opacity-50 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 inline mr-2 animate-spin" /> : null}
              getStateInstance
            </button>

            {/* Spacer */}
            <div className="h-4"></div>

            {/* Phone Number for sendMessage */}
            <div>
              <Input
                type="text"
                placeholder="77771234567"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Message Text for sendMessage */}
            <div>
              <Input
                type="text"
                placeholder="Hello World!"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* sendMessage Button */}
            <button
              onClick={handleSendMessage}
              disabled={loading}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-100 disabled:opacity-50 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 inline mr-2 animate-spin" /> : null}
              sendMessage
            </button>

            {/* Spacer */}
            <div className="h-4"></div>

            {/* Phone Number for sendFileByUrl */}
            <div>
              <Input
                type="text"
                placeholder="77771234567"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* File URL for sendFileByUrl */}
            <div>
              <Input
                type="text"
                placeholder="https://my-site.com/my/horse.png"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* sendFileByUrl Button */}
            <button
              onClick={handleSendFileByUrl}
              disabled={loading}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-100 disabled:opacity-50 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 inline mr-2 animate-spin" /> : null}
              sendFileByUrl
            </button>
          </div>
        </div>

        {/* Right Column - Output Results */}
        <div className="w-1/2 p-8 overflow-y-auto bg-white">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Ответ:</h3>

            {responses.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400">
                  Результаты вызовов API будут отображены здесь
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {responses.map((response, index) => (
                  <div
                    key={index}
                    className="p-4 border border-gray-300 rounded-lg bg-gray-50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-800">
                          {response.method}
                        </p>
                        <p className="text-xs text-gray-500">{response.timestamp}</p>
                      </div>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            JSON.stringify(response.data || response.error, null, 2),
                            index
                          )
                        }
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                        title="Копировать результат"
                      >
                        {copiedIndex === index ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="bg-white rounded p-3 border border-gray-200 overflow-x-auto">
                      <pre className="text-xs text-gray-700 font-mono whitespace-pre-wrap break-words">
                        {response.status === 'success'
                          ? JSON.stringify(response.data, null, 2)
                          : response.error}
                      </pre>
                    </div>

                    <div className="mt-2 flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          response.status === 'success'
                            ? 'bg-green-500'
                            : response.status === 'error'
                            ? 'bg-red-500'
                            : 'bg-blue-500'
                        }`}
                      ></div>
                      <span className="text-xs font-medium text-gray-600">
                        {response.status === 'success'
                          ? 'Успешно'
                          : response.status === 'error'
                          ? 'Ошибка'
                          : 'Загрузка'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 right-4 text-sm text-green-600 font-semibold">
        GREEN API © 2025
      </div>
    </div>
  );
}
