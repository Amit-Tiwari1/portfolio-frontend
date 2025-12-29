import type { PageWrapperProps } from "../types/pageWrapperProps";

export default function PageWrapper({ title, children }: PageWrapperProps) {
  return (
    <div className="h-screen bg-gray-100 p-4">
      <div className="h-full flex flex-col bg-white rounded-xl shadow-md overflow-hidden">
        
        {title && (
          <div className="px-6 py-4 border-b bg-white">
            <h2 className="text-2xl font-semibold text-gray-800">
              {title}
            </h2>
          </div>
        )}

     
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {children}
        </div>

      </div>
    </div>
  );
}
