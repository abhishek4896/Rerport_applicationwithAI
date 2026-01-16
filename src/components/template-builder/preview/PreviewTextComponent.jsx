// import React from 'react';
// import { Sparkles } from 'lucide-react';

// const PreviewTextComponent = ({ component }) => {
//   const { content, isExpression, expressionValue, aiGenerated, aiPrompt, aiGeneratedAt } = component;

//   // If component is mapped to expression, show expression placeholder
//   if (isExpression && expressionValue) {
//     // Check if expressionValue is an object (from expression builder)
//     if (typeof expressionValue === 'object' && expressionValue !== null) {
//       const queryType = expressionValue.queryType || 'Field';
//       const aggregation = expressionValue.aggregationFunction || '';
//       const displayText = `Expression: ${queryType}${aggregation ? ` (${aggregation})` : ''}`;
      
//       return (
//         <div className="preview-component preview-text">
//           <span className="preview-expression">
//             📊 {displayText}
//           </span>
//           {/* ✅ Show AI Badge if marked for AI */}
//           {aiGenerated && (
//             <div className="mt-2 px-2 py-1 bg-purple-50 border border-purple-200 rounded text-xs">
//               <div className="flex items-center gap-1 text-purple-700">
//                 <Sparkles className="w-3 h-3" />
//                 <span className="font-medium">AI Generation Enabled</span>
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     }
    
//     // If it's a string (old format), show it as before
//     if (typeof expressionValue === 'string') {
//       return (
//         <div className="preview-component preview-text">
//           <span className="preview-expression">
//             {expressionValue.length > 100 
//               ? expressionValue.substring(0, 100) + '...' 
//               : expressionValue}
//           </span>
//           {/* ✅ Show AI Badge */}
//           {aiGenerated && (
//             <div className="mt-2 px-2 py-1 bg-purple-50 border border-purple-200 rounded text-xs">
//               <div className="flex items-center gap-1 text-purple-700">
//                 <Sparkles className="w-3 h-3" />
//                 <span className="font-medium">AI Generation Enabled</span>
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     }
//   }

//   // Render markdown to HTML
//   const renderMarkdown = (text) => {
//     let html = text;

//     // Render resource placeholders
//     html = html.replace(/\{\{(Field|Table|Metric):([^}]+)\}\}/g, 
//       '<span class="preview-expression">{{$1:$2}}</span>'
//     );

//     // Bold
//     html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
//     html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');

//     // Italic
//     html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
//     html = html.replace(/_(.*?)_/g, '<em>$1</em>');

//     // Lists
//     html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
//     html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

//     // Line breaks
//     html = html.replace(/\n/g, '<br/>');

//     return html;
//   };

//   return (
//     <div className="preview-component preview-text">
//       {/* ✅ Show AI Badge at Top if Marked */}
//       {aiGenerated && (
//         <div className="mb-3 px-3 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
//           <div className="flex items-start gap-2">
//             <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
//             <div className="flex-1">
//               <div className="text-xs font-semibold text-purple-900 mb-1">
//                 ✨ AI Generation Enabled
//               </div>
//               {aiPrompt && (
//                 <div className="text-xs text-purple-700">
//                   💬 Prompt: "{aiPrompt}"
//                 </div>
//               )}
//               {aiGeneratedAt && (
//                 <div className="text-xs text-purple-600 mt-1">
//                   🕒 Marked: {new Date(aiGeneratedAt).toLocaleDateString()} at {new Date(aiGeneratedAt).toLocaleTimeString()}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Content */}
//       <div 
//         dangerouslySetInnerHTML={{ __html: renderMarkdown(content || '') }}
//       />
//     </div>
//   );
// };

// export default PreviewTextComponent;

// src/components/template-builder/preview/PreviewTextComponent.jsx

import React from 'react';
import { Sparkles } from 'lucide-react';

const PreviewTextComponent = ({ component }) => {
  const { 
    content, 
    isExpression, 
    expressionValue, 
    aiGenerated, 
    system_prompt,
    system_prompt_source,
    user_prompt,
    aiGeneratedAt 
  } = component;

  // If component is mapped to expression, show expression placeholder
  if (isExpression && expressionValue) {
    // Check if expressionValue is an object (from expression builder)
    if (typeof expressionValue === 'object' && expressionValue !== null) {
      const queryType = expressionValue.queryType || 'Field';
      const aggregation = expressionValue.aggregationFunction || '';
      const displayText = `Expression: ${queryType}${aggregation ? ` (${aggregation})` : ''}`;
      
      return (
        <div className="preview-component preview-text">
          <span className="preview-expression">
            📊 {displayText}
          </span>
          {/* ✅ Show AI Badge if marked for AI */}
          {aiGenerated && (
            <div className="mt-2 px-2 py-1 bg-purple-50 border border-purple-200 rounded text-xs">
              <div className="flex items-center gap-1 text-purple-700">
                <Sparkles className="w-3 h-3" />
                <span className="font-medium">AI Generation Enabled</span>
              </div>
            </div>
          )}
        </div>
      );
    }
    
    // If it's a string (old format), show it as before
    if (typeof expressionValue === 'string') {
      return (
        <div className="preview-component preview-text">
          <span className="preview-expression">
            {expressionValue.length > 100 
              ? expressionValue.substring(0, 100) + '...' 
              : expressionValue}
          </span>
          {/* ✅ Show AI Badge */}
          {aiGenerated && (
            <div className="mt-2 px-2 py-1 bg-purple-50 border border-purple-200 rounded text-xs">
              <div className="flex items-center gap-1 text-purple-700">
                <Sparkles className="w-3 h-3" />
                <span className="font-medium">AI Generation Enabled</span>
              </div>
            </div>
          )}
        </div>
      );
    }
  }

  // Render markdown to HTML
  const renderMarkdown = (text) => {
    let html = text;

    // Render resource placeholders
    html = html.replace(/\{\{(Field|Table|Metric):([^}]+)\}\}/g, 
      '<span class="preview-expression">{{$1:$2}}</span>'
    );

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    html = html.replace(/_(.*?)_/g, '<em>$1</em>');

    // Lists
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

    // Line breaks
    html = html.replace(/\n/g, '<br/>');

    return html;
  };

  // ✅ Helper to get prompt file name
  const getPromptFileName = () => {
    const promptFiles = {
      brsr_prompts: 'BRSR Prompts',
      financial_prompts: 'Financial',
      supplier_prompts: 'Supplier'
    };
    return promptFiles[system_prompt_source] || system_prompt_source;
  };

  return (
    <div className="preview-component preview-text">
      {/* ✅ Show AI Badge at Top if Marked */}
      {aiGenerated && (
        <div className="mb-3 px-3 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-xs font-semibold text-purple-900 mb-1">
                ✨ AI Generation Enabled
              </div>
              
              {/* ✅ System Prompt Info */}
              {system_prompt && (
                <div className="text-xs bg-indigo-50 border border-indigo-200 rounded p-2 mb-1">
                  <div className="font-medium text-indigo-900 mb-0.5">
                    🎯 System Prompt: {getPromptFileName()}
                  </div>
                  <div className="text-indigo-700 line-clamp-2">
                    {system_prompt.length > 100 
                      ? system_prompt.substring(0, 100) + '...' 
                      : system_prompt}
                  </div>
                </div>
              )}
              
              {/* ✅ User Prompt Info */}
              {user_prompt && (
                <div className="text-xs text-purple-700 bg-purple-50 border border-purple-200 rounded p-2 mb-1">
                  <span className="font-medium">💬 User Instructions:</span> "{user_prompt}"
                </div>
              )}
              
              {/* ✅ Timestamp */}
              {aiGeneratedAt && (
                <div className="text-xs text-purple-600 mt-1">
                  🕒 Marked: {new Date(aiGeneratedAt).toLocaleDateString()} at {new Date(aiGeneratedAt).toLocaleTimeString()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div 
        dangerouslySetInnerHTML={{ __html: renderMarkdown(content || '') }}
      />
    </div>
  );
};

export default PreviewTextComponent;