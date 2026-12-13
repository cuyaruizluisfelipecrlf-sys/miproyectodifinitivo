import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Error inesperado en la aplicación.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#141619] flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-slate-200 rounded-2xl p-6 bg-[#F7F8FA] space-y-4">
            <h2 className="font-archivo text-xl font-bold">Ocurrió un inconveniente</h2>
            <p className="text-sm text-[#4B5563]">
              No pudimos completar la operación solicitada. Puedes recargar la página para continuar.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-xl bg-[#C25A0A] text-white text-xs font-semibold hover:bg-[#A44906] transition-colors cursor-pointer"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
