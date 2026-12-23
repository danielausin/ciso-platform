
import React, { useState, useCallback } from 'react';
import DashboardCard from '../components/DashboardCard';
import { callGeminiAI } from '../services/geminiService';
import { Type } from '@google/genai';

const BudgetAI: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleBusinessImpact = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        const prompt = `
            Calcula el valor de impacto de negocio (Business Impact Value) de un incidente de seguridad crítico en el activo "PAY-GW-ECOMM" que soporta la línea de negocio "Ecommerce".
            
            Considera los siguientes datos:
            - Línea de negocio: Ecommerce
            - Ingresos mensuales: $2,000,000
            - El activo es crítico para el procesamiento de pagos.
            - Un incidente crítico podría causar una indisponibilidad de 24 horas y una pérdida de reputación del 5% de los ingresos del mes siguiente.
            
            Proporciona un desglose del cálculo, incluyendo:
            1.  Pérdida de ingresos directa por la indisponibilidad.
            2.  Pérdida estimada por daño reputacional.
            3.  Costes de respuesta a incidentes (estimar en $50,000).
            4.  Valor total del impacto de negocio.

            Presenta el resultado de forma clara y concisa, en formato Markdown.
        `;

        try {
            const responseText = await callGeminiAI(prompt);
            setResult(responseText);
        } catch (e) {
            setError('Error al calcular el impacto de negocio. Por favor, inténtelo de nuevo.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleBudgetManagement = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        const prompt = `
            Eres un CISO experto. Tu tarea es generar una propuesta de distribución del presupuesto de seguridad para las líneas de negocio "Ecommerce" y "Call Center".
            Debes asignar los costes de los servicios de seguridad a cada línea de negocio basándote en su criticidad e ingresos.
            
            Datos:
            - Ecommerce: Ingresos $2M/mes. Alta criticidad.
            - Call Center: Ingresos $1M/mes. Media-alta criticidad.
            - Asigna un mayor porcentaje del presupuesto a Ecommerce por sus mayores ingresos y criticidad. Una distribución 70/30 es una buena referencia.
            
            Devuelve la respuesta en formato JSON.
        `;

        const schema = {
          type: Type.OBJECT,
          properties: {
            ecommerce: {
              type: Type.OBJECT,
              properties: {
                totalBudget: { type: Type.NUMBER, description: 'Presupuesto total para Ecommerce' },
                justification: { type: Type.STRING, description: 'Justificación de la asignación' },
              }
            },
            callCenter: {
              type: Type.OBJECT,
              properties: {
                totalBudget: { type: Type.NUMBER, description: 'Presupuesto total para Call Center' },
                justification: { type: Type.STRING, description: 'Justificación de la asignación' },
              }
            },
            summary: { type: Type.STRING, description: 'Resumen global de la estrategia de presupuesto.' }
          }
        };

        try {
            const responseText = await callGeminiAI(prompt, schema);
            // Parse and format the JSON for better display
            const parsedJson = JSON.parse(responseText);
            const formattedResult = `\`\`\`json\n${JSON.stringify(parsedJson, null, 2)}\n\`\`\``;
            setResult(formattedResult);
        } catch (e) {
            setError('Error al gestionar el presupuesto. Por favor, inténtelo de nuevo.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="space-y-6">
            <DashboardCard title="Agentes de Inteligencia Artificial">
                <p className="text-gray-400 mb-6">
                    Utilice los agentes de IA para realizar cálculos complejos y obtener recomendaciones estratégicas basadas en los datos de su negocio.
                </p>
                {!process.env.API_KEY && (
                    <p className="text-yellow-300 bg-yellow-900/40 p-4 rounded-md mb-4">
                        Los agentes necesitan una clave de Gemini en <code>.env.local</code>. El resto de la demo funciona sin ella.
                    </p>
                )}
                <div className="flex space-x-4">
                    <button
                        onClick={handleBusinessImpact}
                        disabled={isLoading}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                        Calcular Impacto de Negocio
                    </button>
                    <button
                        onClick={handleBudgetManagement}
                        disabled={isLoading}
                        className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                        Gestionar Presupuesto por Línea de Servicio
                    </button>
                </div>
            </DashboardCard>

            {(isLoading || result || error) && (
                 <DashboardCard title="Resultado del Agente de IA">
                    {isLoading && (
                         <div className="flex items-center justify-center space-x-2">
                             <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400"></div>
                             <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400" style={{animationDelay: '0.2s'}}></div>
                             <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400" style={{animationDelay: '0.4s'}}></div>
                             <span className="ml-2 text-gray-300">Procesando...</span>
                         </div>
                    )}
                    {error && <p className="text-red-400 bg-red-900/50 p-4 rounded-md">{error}</p>}
                    {result && (
                        <div className="prose prose-invert bg-gray-900 p-4 rounded-md max-w-none">
                            <pre className="whitespace-pre-wrap"><code>{result.replace(/```json\n|```/g, '')}</code></pre>
                        </div>
                    )}
                </DashboardCard>
            )}
        </div>
    );
};

export default BudgetAI;
