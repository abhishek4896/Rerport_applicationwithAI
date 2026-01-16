// import React, { useState, useRef } from 'react';
// import { Link2, Type, Bold, Italic, List, Eye, Edit3, Search, X, Sparkles, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
// import Button from '../../ui/Button';
// import ResourceSearchModal from './ResourceSearchModal';
// import { ExpressionBuilder } from '@emitrix-io/expression-builder-ui'; 

// const TextComponent = ({ component, onUpdate }) => {
//   const [content, setContent] = useState(component.content || 'Enter your text here...');
//   const [isExpression, setIsExpression] = useState(component.isExpression || false);
//   const [expressionValue, setExpressionValue] = useState(component.expressionValue || null); 
//   const [viewMode, setViewMode] = useState('edit');
//   const [showResourceModal, setShowResourceModal] = useState(false);
//   const [showExpressionBuilder, setShowExpressionBuilder] = useState(false);
  
//   // ✅ AI States
//   const [showAISection, setShowAISection] = useState(false);
//   const [aiPrompt, setAiPrompt] = useState(component.aiPrompt || '');
//   const [isAIGenerating, setIsAIGenerating] = useState(false);
//   const [aiGenerated, setAiGenerated] = useState(component.aiGenerated || false);
//   const [aiGeneratedAt, setAiGeneratedAt] = useState(component.aiGeneratedAt || null);
  
//   const textareaRef = useRef(null);
//   const cursorPositionRef = useRef(0);

//   const handleContentChange = (e) => {
//     const value = e.target.value;
//     setContent(value);
//     if (onUpdate) {
//       onUpdate({ content: value });
//     }
//   };

//   // Handle Expression Save
//   const handleExpressionSave = (value) => {
//     console.log('💾 Expression saved:', value);
//     setExpressionValue(value);
//     setIsExpression(true);
//     if (onUpdate) {
//       onUpdate({ 
//         expressionValue: value,
//         isExpression: true 
//       });
//     }
//     setShowExpressionBuilder(false);
//   };

//   // Handle Expression Change
//   const handleExpressionChange = (value) => {
//     console.log('📝 Expression changed:', value);
//     setExpressionValue(value);
//   };

//   // Toggle Expression Builder
//   const handleMapToExpression = () => {
//     if (isExpression) {
//       setIsExpression(false);
//       setExpressionValue(null);
//       if (onUpdate) {
//         onUpdate({ 
//           expressionValue: null,
//           isExpression: false 
//         });
//       }
//     } else {
//       setShowExpressionBuilder(true);
//     }
//   };

//   // ✅ Handle AI Rephrase
//   const handleAIRephrase = () => {
//     setIsAIGenerating(true);
    
//     // Simulate AI processing (2 seconds)
//     setTimeout(() => {
//       const timestamp = new Date().toISOString();
      
//       // Set AI flags (DON'T change content)
//       setAiGenerated(true);
//       setAiGeneratedAt(timestamp);
//       setIsAIGenerating(false);
//       setShowAISection(false);
      
//       // Update component with flags
//       if (onUpdate) {
//         onUpdate({
//           aiGenerated: true,
//           aiPrompt: aiPrompt,
//           aiGeneratedAt: timestamp
//         });
//       }
//     }, 2000);
//   };

//   // ✅ Handle Undo AI
//   const handleUndoAI = () => {
//     setAiGenerated(false);
//     setAiPrompt('');
//     setAiGeneratedAt(null);
    
//     if (onUpdate) {
//       onUpdate({
//         aiGenerated: false,
//         aiPrompt: null,
//         aiGeneratedAt: null
//       });
//     }
//   };

//   // Save cursor position before opening modal
//   const handleResourceClick = () => {
//     if (textareaRef.current) {
//       cursorPositionRef.current = textareaRef.current.selectionStart;
//     }
//     setShowResourceModal(true);
//   };

//   // Insert resource at cursor position
//   const handleResourceInsert = (resourceText) => {
//     const cursorPos = cursorPositionRef.current;
//     const newContent = content.slice(0, cursorPos) + resourceText + content.slice(cursorPos);
    
//     setContent(newContent);
//     if (onUpdate) {
//       onUpdate({ content: newContent });
//     }

//     setTimeout(() => {
//       if (textareaRef.current) {
//         textareaRef.current.focus();
//         const newCursorPos = cursorPos + resourceText.length;
//         textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
//       }
//     }, 100);
//   };

//   // Basic formatting helpers
//   const insertFormatting = (before, after = '') => {
//     const textarea = textareaRef.current;
//     if (!textarea) return;

//     const start = textarea.selectionStart;
//     const end = textarea.selectionEnd;
//     const selectedText = content.substring(start, end);
//     const newText = content.substring(0, start) + before + selectedText + after + content.substring(end);
    
//     setContent(newText);
//     if (onUpdate) {
//       onUpdate({ content: newText });
//     }

//     setTimeout(() => {
//       textarea.focus();
//       textarea.setSelectionRange(start + before.length, end + before.length);
//     }, 0);
//   };

//   // Convert Markdown to HTML for preview
//   const renderMarkdown = (text) => {
//     let html = text;

//     html = html.replace(/\{\{(Field|Table|Metric):([^}]+)\}\}/g, 
//       '<span class="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-mono">{{$1:$2}}</span>'
//     );

//     html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
//     html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
//     html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
//     html = html.replace(/_(.*?)_/g, '<em>$1</em>');
//     html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
//     html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
//     html = html.replace(/\n/g, '<br/>');

//     return html;
//   };

//   return (
//     <div className="space-y-3">
//       {/* Toolbar */}
//       <div className="flex items-center justify-between p-2 bg-gray-50 border border-gray-300 rounded-t">
//         <div className="flex items-center gap-2">
//           {/* Formatting Buttons */}
//           <button
//             onClick={() => insertFormatting('**', '**')}
//             className="p-1.5 hover:bg-gray-200 rounded transition-colors"
//             title="Bold"
//             disabled={viewMode === 'preview'}
//           >
//             <Bold className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
//           </button>
//           <button
//             onClick={() => insertFormatting('*', '*')}
//             className="p-1.5 hover:bg-gray-200 rounded transition-colors"
//             title="Italic"
//             disabled={viewMode === 'preview'}
//           >
//             <Italic className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
//           </button>
//           <button
//             onClick={() => insertFormatting('\n- ')}
//             className="p-1.5 hover:bg-gray-200 rounded transition-colors"
//             title="Bullet List"
//             disabled={viewMode === 'preview'}
//           >
//             <List className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
//           </button>

//           <div className="w-px h-6 bg-gray-300 mx-1"></div>

//           {/* Resource Search Button */}
//           <button
//             onClick={handleResourceClick}
//             className="flex items-center gap-1.5 px-3 py-1.5 bg-[#032D60] text-white rounded hover:bg-[#02244a] transition-colors"
//             title="Insert Resource"
//             disabled={viewMode === 'preview'}
//           >
//             <Search className="w-4 h-4" />
//             <span className="text-xs font-medium">Resource</span>
//           </button>

//           <div className="w-px h-6 bg-gray-300 mx-1"></div>

//           {/* View Mode Toggle */}
//           <button
//             onClick={() => setViewMode('edit')}
//             className={`p-1.5 rounded transition-colors ${
//               viewMode === 'edit' 
//                 ? 'bg-[#032D60] text-white' 
//                 : 'text-gray-600 hover:bg-gray-200'
//             }`}
//             title="Edit Mode"
//           >
//             <Edit3 className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => setViewMode('preview')}
//             className={`p-1.5 rounded transition-colors ${
//               viewMode === 'preview' 
//                 ? 'bg-[#032D60] text-white' 
//                 : 'text-gray-600 hover:bg-gray-200'
//             }`}
//             title="Preview Mode"
//           >
//             <Eye className="w-4 h-4" />
//           </button>
//         </div>

//         <span className="text-xs text-gray-500">
//           {viewMode === 'edit' ? 'Markdown syntax' : 'Preview'}
//         </span>
//       </div>

//       {/* Content Area */}
//       <div className="bg-white rounded-b border border-gray-300 border-t-0">
//         {viewMode === 'edit' ? (
//           <textarea
//             ref={textareaRef}
//             id={`text-${component.id}`}
//             value={content}
//             onChange={handleContentChange}
//             rows={8}
//             placeholder="Enter your text here...
// Use Markdown formatting:
// **bold** *italic* - lists
// Click [Resource] to insert dynamic values"
//             className="w-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#032D60] rounded-b resize-none font-mono text-sm"
//           />
//         ) : (
//           <div 
//             className="px-4 py-3 min-h-[200px] prose prose-sm max-w-none"
//             dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
//             style={{
//               lineHeight: '1.6',
//               color: '#374151'
//             }}
//           />
//         )}
//       </div>

//       {/* ✅ AI Rephrase Section */}
//       <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-3">
//         <div className="flex items-center justify-between">
//           <button
//             onClick={() => setShowAISection(!showAISection)}
//             className="flex items-center gap-2 text-sm font-medium text-purple-900 hover:text-purple-700 transition-colors"
//           >
//             <Sparkles className="w-4 h-4" />
//             <span>Rephrase with AI</span>
//             {showAISection ? (
//               <ChevronUp className="w-4 h-4" />
//             ) : (
//               <ChevronDown className="w-4 h-4" />
//             )}
//           </button>

//           {aiGenerated && (
//             <button
//               onClick={handleUndoAI}
//               className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
//               title="Undo AI"
//             >
//               <RotateCcw className="w-3 h-3" />
//               Undo
//             </button>
//           )}
//         </div>

//         {/* Expanded AI Section */}
//         {showAISection && (
//           <div className="mt-3 space-y-3">
//             <div>
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 💬 AI Instructions (Optional)
//               </label>
//               <textarea
//                 value={aiPrompt}
//                 onChange={(e) => setAiPrompt(e.target.value)}
//                 placeholder="e.g., Make it more formal and concise"
//                 rows={2}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
//               />
//             </div>

//             <div className="flex items-center justify-end gap-2">
//               <button
//                 onClick={() => setShowAISection(false)}
//                 className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAIRephrase}
//                 disabled={isAIGenerating}
//                 className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isAIGenerating ? (
//                   <>
//                     <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     <span>Generating...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles className="w-3 h-3" />
//                     <span>Generate</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         )}

//         {/* AI Generated Badge */}
//         {aiGenerated && !showAISection && (
//           <div className="mt-2 pt-2 border-t border-purple-200">
//             <div className="flex items-start gap-2 text-xs">
//               <div className="flex-1">
//                 <div className="flex items-center gap-1 text-green-700 font-medium mb-1">
//                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
//                   Marked for AI Generation
//                 </div>
//                 {aiPrompt && (
//                   <div className="text-gray-600">
//                     💬 Prompt: "{aiPrompt}"
//                   </div>
//                 )}
//                 {aiGeneratedAt && (
//                   <div className="text-gray-500 mt-0.5">
//                     🕒 {new Date(aiGeneratedAt).toLocaleString()}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Map to Expression Button */}
//       <div className="flex items-center justify-between">
//         <span className="text-xs text-gray-500 flex items-center gap-1">
//           <Type className="w-3 h-3" />
//           {isExpression ? 'Mapped to expression' : 'Static content'}
//         </span>
//         <Button
//           variant={isExpression ? 'primary' : 'outline'}
//           size="xs"
//           onClick={handleMapToExpression}
//         >
//           <Link2 className="w-3 h-3 mr-1" />
//           {isExpression ? 'Unmap Expression' : 'Map to Expression'}
//         </Button>
//       </div>

//       {/* Resource Search Modal */}
//       <ResourceSearchModal
//         isOpen={showResourceModal}
//         onClose={() => setShowResourceModal(false)}
//         onInsert={handleResourceInsert}
//       />

//       {/* Expression Builder Modal */}
//       {showExpressionBuilder && (
//         <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50">
//           <div className="flex min-h-full items-center justify-center p-4">
//             <div className="relative bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
//               <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
//                 <h3 className="text-lg font-semibold text-gray-900">
//                   Expression Builder
//                 </h3>
//                 <button
//                   onClick={() => setShowExpressionBuilder(false)}
//                   className="p-1 hover:bg-gray-200 rounded transition-colors"
//                 >
//                   <X className="w-5 h-5 text-gray-600" />
//                 </button>
//               </div>
//               <div className="p-4">
//                 <ExpressionBuilder
//                   apiBaseUrl="http://localhost:4001"
//                   value={expressionValue}
//                   onChange={handleExpressionChange}
//                   onSave={handleExpressionSave}
//                   showTestPanel={true}
//                   placeholder="Click the settings icon to start building field expressions..."
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TextComponent;

// src/components/template-builder/canvas/components/TextComponent.jsx

// import React, { useState, useRef } from 'react';
// import { Link2, Type, Bold, Italic, List, Eye, Edit3, Search, X, Sparkles, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
// import Button from '../../ui/Button';
// import ResourceSearchModal from './ResourceSearchModal';
// import { ExpressionBuilder } from '@emitrix-io/expression-builder-ui';
// import { getAllPromptFiles, getSystemPrompt } from '../../../config/ai-prompts/systemPrompts.config'; // ✅ NEW

// const TextComponent = ({ component, onUpdate, subsectionId }) => { // ✅ ADD subsectionId prop
//   const [content, setContent] = useState(component.content || 'Enter your text here...');
//   const [isExpression, setIsExpression] = useState(component.isExpression || false);
//   const [expressionValue, setExpressionValue] = useState(component.expressionValue || null);
//   const [viewMode, setViewMode] = useState('edit');
//   const [showResourceModal, setShowResourceModal] = useState(false);
//   const [showExpressionBuilder, setShowExpressionBuilder] = useState(false);
  
//   // ✅ AI States
//   const [showAISection, setShowAISection] = useState(false);
//   const [systemPrompt, setSystemPrompt] = useState(component.system_prompt || '');
//   const [systemPromptSource, setSystemPromptSource] = useState(component.system_prompt_source || '');
//   const [userPrompt, setUserPrompt] = useState(component.user_prompt || '');
//   const [isAIGenerating, setIsAIGenerating] = useState(false);
//   const [aiGenerated, setAiGenerated] = useState(component.aiGenerated || false);
//   const [aiGeneratedAt, setAiGeneratedAt] = useState(component.aiGeneratedAt || null);
  
//   const textareaRef = useRef(null);
//   const cursorPositionRef = useRef(0);
//   const promptFiles = getAllPromptFiles();

//   const handleContentChange = (e) => {
//     const value = e.target.value;
//     setContent(value);
//     if (onUpdate) {
//       onUpdate({ content: value });
//     }
//   };

//   // Handle Expression Save
//   const handleExpressionSave = (value) => {
//     console.log('💾 Expression saved:', value);
//     setExpressionValue(value);
//     setIsExpression(true);
//     if (onUpdate) {
//       onUpdate({ 
//         expressionValue: value,
//         isExpression: true 
//       });
//     }
//     setShowExpressionBuilder(false);
//   };

//   // Handle Expression Change
//   const handleExpressionChange = (value) => {
//     console.log('📝 Expression changed:', value);
//     setExpressionValue(value);
//   };

//   // Toggle Expression Builder
//   const handleMapToExpression = () => {
//     if (isExpression) {
//       setIsExpression(false);
//       setExpressionValue(null);
//       if (onUpdate) {
//         onUpdate({ 
//           expressionValue: null,
//           isExpression: false 
//         });
//       }
//     } else {
//       setShowExpressionBuilder(true);
//     }
//   };

//   // ✅ Handle Prompt File Selection
//   const handlePromptFileChange = (e) => {
//     const promptFileId = e.target.value;
    
//     if (!promptFileId) {
//       // Clear system prompt
//       setSystemPrompt('');
//       setSystemPromptSource('');
//       if (onUpdate) {
//         onUpdate({
//           system_prompt: null,
//           system_prompt_source: null
//         });
//       }
//       return;
//     }
    
//     // Get system prompt for this subsection
//     const prompt = getSystemPrompt(promptFileId, subsectionId);
    
//     if (prompt) {
//       setSystemPrompt(prompt);
//       setSystemPromptSource(promptFileId);
      
//       if (onUpdate) {
//         onUpdate({
//           system_prompt: prompt,
//           system_prompt_source: promptFileId
//         });
//       }
//     }
//   };

//   // ✅ Handle AI Rephrase
//   const handleAIRephrase = () => {
//     setIsAIGenerating(true);
    
//     // Simulate AI processing (2 seconds)
//     setTimeout(() => {
//       const timestamp = new Date().toISOString();
      
//       // Set AI flags (DON'T change content)
//       setAiGenerated(true);
//       setAiGeneratedAt(timestamp);
//       setIsAIGenerating(false);
//       setShowAISection(false);
      
//       // Update component with flags
//       if (onUpdate) {
//         onUpdate({
//           aiGenerated: true,
//           system_prompt: systemPrompt,
//           system_prompt_source: systemPromptSource,
//           user_prompt: userPrompt || null,
//           aiGeneratedAt: timestamp
//         });
//       }
//     }, 2000);
//   };

//   // ✅ Handle Undo AI (Clear only user_prompt, keep system)
//   const handleUndoAI = () => {
//     setAiGenerated(false);
//     setUserPrompt('');
//     setAiGeneratedAt(null);
    
//     if (onUpdate) {
//       onUpdate({
//         aiGenerated: false,
//         user_prompt: null,
//         aiGeneratedAt: null
//         // Keep system_prompt and system_prompt_source
//       });
//     }
//   };

//   // Save cursor position before opening modal
//   const handleResourceClick = () => {
//     if (textareaRef.current) {
//       cursorPositionRef.current = textareaRef.current.selectionStart;
//     }
//     setShowResourceModal(true);
//   };

//   // Insert resource at cursor position
//   const handleResourceInsert = (resourceText) => {
//     const cursorPos = cursorPositionRef.current;
//     const newContent = content.slice(0, cursorPos) + resourceText + content.slice(cursorPos);
    
//     setContent(newContent);
//     if (onUpdate) {
//       onUpdate({ content: newContent });
//     }

//     setTimeout(() => {
//       if (textareaRef.current) {
//         textareaRef.current.focus();
//         const newCursorPos = cursorPos + resourceText.length;
//         textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
//       }
//     }, 100);
//   };

//   // Basic formatting helpers
//   const insertFormatting = (before, after = '') => {
//     const textarea = textareaRef.current;
//     if (!textarea) return;

//     const start = textarea.selectionStart;
//     const end = textarea.selectionEnd;
//     const selectedText = content.substring(start, end);
//     const newText = content.substring(0, start) + before + selectedText + after + content.substring(end);
    
//     setContent(newText);
//     if (onUpdate) {
//       onUpdate({ content: newText });
//     }

//     setTimeout(() => {
//       textarea.focus();
//       textarea.setSelectionRange(start + before.length, end + before.length);
//     }, 0);
//   };

//   // Convert Markdown to HTML for preview
//   const renderMarkdown = (text) => {
//     let html = text;

//     html = html.replace(/\{\{(Field|Table|Metric):([^}]+)\}\}/g, 
//       '<span class="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-mono">{{$1:$2}}</span>'
//     );

//     html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
//     html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
//     html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
//     html = html.replace(/_(.*?)_/g, '<em>$1</em>');
//     html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
//     html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
//     html = html.replace(/\n/g, '<br/>');

//     return html;
//   };

//   return (
//     <div className="space-y-3">
//       {/* ✅ System Prompt Badge (Always Visible) */}
//       {systemPrompt && (
//         <div className="px-3 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg">
//           <div className="flex items-center gap-2 text-xs">
//             <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
//             <span className="font-medium text-indigo-900">
//               System Prompt Applied: {promptFiles.find(p => p.id === systemPromptSource)?.name || 'Custom'}
//             </span>
//           </div>
//         </div>
//       )}

//       {/* Toolbar */}
//       <div className="flex items-center justify-between p-2 bg-gray-50 border border-gray-300 rounded-t">
//         <div className="flex items-center gap-2">
//           {/* Formatting Buttons */}
//           <button
//             onClick={() => insertFormatting('**', '**')}
//             className="p-1.5 hover:bg-gray-200 rounded transition-colors"
//             title="Bold"
//             disabled={viewMode === 'preview'}
//           >
//             <Bold className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
//           </button>
//           <button
//             onClick={() => insertFormatting('*', '*')}
//             className="p-1.5 hover:bg-gray-200 rounded transition-colors"
//             title="Italic"
//             disabled={viewMode === 'preview'}
//           >
//             <Italic className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
//           </button>
//           <button
//             onClick={() => insertFormatting('\n- ')}
//             className="p-1.5 hover:bg-gray-200 rounded transition-colors"
//             title="Bullet List"
//             disabled={viewMode === 'preview'}
//           >
//             <List className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
//           </button>

//           <div className="w-px h-6 bg-gray-300 mx-1"></div>

//           {/* Resource Search Button */}
//           <button
//             onClick={handleResourceClick}
//             className="flex items-center gap-1.5 px-3 py-1.5 bg-[#032D60] text-white rounded hover:bg-[#02244a] transition-colors"
//             title="Insert Resource"
//             disabled={viewMode === 'preview'}
//           >
//             <Search className="w-4 h-4" />
//             <span className="text-xs font-medium">Resource</span>
//           </button>

//           <div className="w-px h-6 bg-gray-300 mx-1"></div>

//           {/* View Mode Toggle */}
//           <button
//             onClick={() => setViewMode('edit')}
//             className={`p-1.5 rounded transition-colors ${
//               viewMode === 'edit' 
//                 ? 'bg-[#032D60] text-white' 
//                 : 'text-gray-600 hover:bg-gray-200'
//             }`}
//             title="Edit Mode"
//           >
//             <Edit3 className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => setViewMode('preview')}
//             className={`p-1.5 rounded transition-colors ${
//               viewMode === 'preview' 
//                 ? 'bg-[#032D60] text-white' 
//                 : 'text-gray-600 hover:bg-gray-200'
//             }`}
//             title="Preview Mode"
//           >
//             <Eye className="w-4 h-4" />
//           </button>
//         </div>

//         <span className="text-xs text-gray-500">
//           {viewMode === 'edit' ? 'Markdown syntax' : 'Preview'}
//         </span>
//       </div>

//       {/* Content Area */}
//       <div className="bg-white rounded-b border border-gray-300 border-t-0">
//         {viewMode === 'edit' ? (
//           <textarea
//             ref={textareaRef}
//             id={`text-${component.id}`}
//             value={content}
//             onChange={handleContentChange}
//             rows={8}
//             placeholder="Enter your text here...
// Use Markdown formatting:
// **bold** *italic* - lists
// Click [Resource] to insert dynamic values"
//             className="w-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#032D60] rounded-b resize-none font-mono text-sm"
//           />
//         ) : (
//           <div 
//             className="px-4 py-3 min-h-[200px] prose prose-sm max-w-none"
//             dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
//             style={{
//               lineHeight: '1.6',
//               color: '#374151'
//             }}
//           />
//         )}
//       </div>

//       {/* ✅ AI Rephrase Section */}
//       <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-3">
//         <div className="flex items-center justify-between">
//           <button
//             onClick={() => setShowAISection(!showAISection)}
//             className="flex items-center gap-2 text-sm font-medium text-purple-900 hover:text-purple-700 transition-colors"
//           >
//             <Sparkles className="w-4 h-4" />
//             <span>Rephrase with AI</span>
//             {showAISection ? (
//               <ChevronUp className="w-4 h-4" />
//             ) : (
//               <ChevronDown className="w-4 h-4" />
//             )}
//           </button>

//           {aiGenerated && (
//             <button
//               onClick={handleUndoAI}
//               className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
//               title="Undo AI"
//             >
//               <RotateCcw className="w-3 h-3" />
//               Undo
//             </button>
//           )}
//         </div>

//         {/* Expanded AI Section */}
//         {showAISection && (
//           <div className="mt-3 space-y-3">
//             {/* ✅ Prompt File Selector */}
//             <div>
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 🎯 Choose Prompt File
//               </label>
//               <select
//                 value={systemPromptSource}
//                 onChange={handlePromptFileChange}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               >
//                 <option value="">None</option>
//                 {promptFiles.map((file) => (
//                   <option key={file.id} value={file.id}>
//                     {file.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* ✅ System Prompt Display (Read-only) */}
//             {systemPrompt && (
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   🎯 System Prompt (Auto-applied)
//                 </label>
//                 <textarea
//                   value={systemPrompt}
//                   readOnly
//                   rows={3}
//                   className="w-full px-3 py-2 text-sm border border-indigo-300 rounded-lg bg-indigo-50 text-indigo-900 resize-none cursor-not-allowed"
//                 />
//               </div>
//             )}

//             {/* ✅ User Prompt (Editable) */}
//             <div>
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 💬 User Instructions (Optional)
//               </label>
//               <textarea
//                 value={userPrompt}
//                 onChange={(e) => setUserPrompt(e.target.value)}
//                 placeholder="e.g., Also emphasize sustainability"
//                 rows={2}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
//               />
//             </div>

//             <div className="flex items-center justify-end gap-2">
//               <button
//                 onClick={() => setShowAISection(false)}
//                 className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAIRephrase}
//                 disabled={isAIGenerating}
//                 className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isAIGenerating ? (
//                   <>
//                     <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     <span>Generating...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles className="w-3 h-3" />
//                     <span>Generate</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         )}

//         {/* AI Generated Badge */}
//         {aiGenerated && !showAISection && (
//           <div className="mt-2 pt-2 border-t border-purple-200">
//             <div className="flex items-start gap-2 text-xs">
//               <div className="flex-1 space-y-1">
//                 <div className="flex items-center gap-1 text-green-700 font-medium">
//                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
//                   Marked for AI Generation
//                 </div>
//                 {systemPrompt && (
//                   <div className="text-indigo-700">
//                     🎯 System: {promptFiles.find(p => p.id === systemPromptSource)?.name}
//                   </div>
//                 )}
//                 {userPrompt && (
//                   <div className="text-gray-600">
//                     💬 User: "{userPrompt}"
//                   </div>
//                 )}
//                 {aiGeneratedAt && (
//                   <div className="text-gray-500">
//                     🕒 {new Date(aiGeneratedAt).toLocaleString()}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Map to Expression Button */}
//       <div className="flex items-center justify-between">
//         <span className="text-xs text-gray-500 flex items-center gap-1">
//           <Type className="w-3 h-3" />
//           {isExpression ? 'Mapped to expression' : 'Static content'}
//         </span>
//         <Button
//           variant={isExpression ? 'primary' : 'outline'}
//           size="xs"
//           onClick={handleMapToExpression}
//         >
//           <Link2 className="w-3 h-3 mr-1" />
//           {isExpression ? 'Unmap Expression' : 'Map to Expression'}
//         </Button>
//       </div>

//       {/* Resource Search Modal */}
//       <ResourceSearchModal
//         isOpen={showResourceModal}
//         onClose={() => setShowResourceModal(false)}
//         onInsert={handleResourceInsert}
//       />

//       {/* Expression Builder Modal */}
//       {showExpressionBuilder && (
//         <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50">
//           <div className="flex min-h-full items-center justify-center p-4">
//             <div className="relative bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
//               <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
//                 <h3 className="text-lg font-semibold text-gray-900">
//                   Expression Builder
//                 </h3>
//                 <button
//                   onClick={() => setShowExpressionBuilder(false)}
//                   className="p-1 hover:bg-gray-200 rounded transition-colors"
//                 >
//                   <X className="w-5 h-5 text-gray-600" />
//                 </button>
//               </div>
//               <div className="p-4">
//                 <ExpressionBuilder
//                   apiBaseUrl="http://localhost:4001"
//                   value={expressionValue}
//                   onChange={handleExpressionChange}
//                   onSave={handleExpressionSave}
//                   showTestPanel={true}
//                   placeholder="Click the settings icon to start building field expressions..."
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TextComponent;

// src/components/template-builder/canvas/components/TextComponent.jsx

import React, { useState, useRef } from 'react';
import { Link2, Type, Bold, Italic, List, Eye, Edit3, Search, X, Sparkles, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../../ui/Button';
import ResourceSearchModal from './ResourceSearchModal';
import { ExpressionBuilder } from '@emitrix-io/expression-builder-ui';
import { getAllPromptFiles, getSystemPrompt } from '../../../config/ai-prompts/systemPrompts.config'; // ✅ NEW

const TextComponent = ({ component, onUpdate, subsectionId }) => {
  const [content, setContent] = useState(component.content || 'Enter your text here...');
  const [isExpression, setIsExpression] = useState(component.isExpression || false);
  const [expressionValue, setExpressionValue] = useState(component.expressionValue || null);
  const [viewMode, setViewMode] = useState('edit');
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [showExpressionBuilder, setShowExpressionBuilder] = useState(false);
  
  // AI States
  const [showAISection, setShowAISection] = useState(false);
  const [systemPrompt, setSystemPrompt] = useState(component.system_prompt || '');
  const [systemPromptSource, setSystemPromptSource] = useState(component.system_prompt_source || '');
  const [userPrompt, setUserPrompt] = useState(component.user_prompt || '');
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [aiGenerated, setAiGenerated] = useState(component.aiGenerated || false);
  const [aiGeneratedAt, setAiGeneratedAt] = useState(component.aiGeneratedAt || null);
  
  const textareaRef = useRef(null);
  const cursorPositionRef = useRef(0);
  const promptFiles = getAllPromptFiles();

  const handleContentChange = (e) => {
    const value = e.target.value;
    setContent(value);
    if (onUpdate) {
      onUpdate({ content: value });
    }
  };

  const handleExpressionSave = (value) => {
    setExpressionValue(value);
    setIsExpression(true);
    if (onUpdate) {
      onUpdate({ 
        expressionValue: value,
        isExpression: true 
      });
    }
    setShowExpressionBuilder(false);
  };

  const handleExpressionChange = (value) => {
    setExpressionValue(value);
  };

  const handleMapToExpression = () => {
    if (isExpression) {
      setIsExpression(false);
      setExpressionValue(null);
      if (onUpdate) {
        onUpdate({ 
          expressionValue: null,
          isExpression: false 
        });
      }
    } else {
      setShowExpressionBuilder(true);
    }
  };

  // Handle Prompt File Selection
  const handlePromptFileChange = (e) => {
    const promptFileId = e.target.value;
    
    if (!promptFileId) {
      setSystemPrompt('');
      setSystemPromptSource('');
      if (onUpdate) {
        onUpdate({
          system_prompt: null,
          system_prompt_source: null
        });
      }
      return;
    }
    
    const prompt = getSystemPrompt(promptFileId, subsectionId);
    
    if (prompt) {
      setSystemPrompt(prompt);
      setSystemPromptSource(promptFileId);
      
      if (onUpdate) {
        onUpdate({
          system_prompt: prompt,
          system_prompt_source: promptFileId
        });
      }
    }
  };

  // Handle AI Rephrase
  const handleAIRephrase = () => {
    setIsAIGenerating(true);
    
    setTimeout(() => {
      const timestamp = new Date().toISOString();
      
      setAiGenerated(true);
      setAiGeneratedAt(timestamp);
      setIsAIGenerating(false);
      setShowAISection(false);
      
      if (onUpdate) {
        onUpdate({
          aiGenerated: true,
          system_prompt: systemPrompt,
          system_prompt_source: systemPromptSource,
          user_prompt: userPrompt || null,
          aiGeneratedAt: timestamp
        });
      }
    }, 2000);
  };

  // ✅ FIXED: Undo clears EVERYTHING (system + user prompts)
  const handleUndoAI = () => {
    setAiGenerated(false);
    setUserPrompt('');
    setSystemPrompt('');
    setSystemPromptSource('');
    setAiGeneratedAt(null);
    
    if (onUpdate) {
      onUpdate({
        aiGenerated: false,
        user_prompt: null,
        system_prompt: null,
        system_prompt_source: null,
        aiGeneratedAt: null
      });
    }
  };

  const handleResourceClick = () => {
    if (textareaRef.current) {
      cursorPositionRef.current = textareaRef.current.selectionStart;
    }
    setShowResourceModal(true);
  };

  const handleResourceInsert = (resourceText) => {
    const cursorPos = cursorPositionRef.current;
    const newContent = content.slice(0, cursorPos) + resourceText + content.slice(cursorPos);
    
    setContent(newContent);
    if (onUpdate) {
      onUpdate({ content: newContent });
    }

    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        const newCursorPos = cursorPos + resourceText.length;
        textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 100);
  };

  const insertFormatting = (before, after = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const newText = content.substring(0, start) + before + selectedText + after + content.substring(end);
    
    setContent(newText);
    if (onUpdate) {
      onUpdate({ content: newText });
    }

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  };

  const renderMarkdown = (text) => {
    let html = text;
    html = html.replace(/\{\{(Field|Table|Metric):([^}]+)\}\}/g, 
      '<span class="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-mono">{{$1:$2}}</span>'
    );
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    html = html.replace(/_(.*?)_/g, '<em>$1</em>');
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    html = html.replace(/\n/g, '<br/>');
    return html;
  };

  return (
    <div className="space-y-2">
      {/* ✅ COMPACT: System Prompt Badge (Always Visible) */}
      {systemPrompt && (
        <div className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-gray-600" />
          <span className="font-medium text-gray-700">
            System: {promptFiles.find(p => p.id === systemPromptSource)?.name || 'Custom'}
          </span>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center justify-between p-2 bg-gray-50 border border-gray-300 rounded-t">
        <div className="flex items-center gap-2">
          <button
            onClick={() => insertFormatting('**', '**')}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
            title="Bold"
            disabled={viewMode === 'preview'}
          >
            <Bold className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
          </button>
          <button
            onClick={() => insertFormatting('*', '*')}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
            title="Italic"
            disabled={viewMode === 'preview'}
          >
            <Italic className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
          </button>
          <button
            onClick={() => insertFormatting('\n- ')}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
            title="Bullet List"
            disabled={viewMode === 'preview'}
          >
            <List className={`w-4 h-4 ${viewMode === 'preview' ? 'text-gray-400' : 'text-gray-700'}`} />
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1"></div>

          <button
            onClick={handleResourceClick}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#032D60] text-white rounded hover:bg-[#02244a] transition-colors"
            title="Insert Resource"
            disabled={viewMode === 'preview'}
          >
            <Search className="w-4 h-4" />
            <span className="text-xs font-medium">Resource</span>
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1"></div>

          <button
            onClick={() => setViewMode('edit')}
            className={`p-1.5 rounded transition-colors ${
              viewMode === 'edit' 
                ? 'bg-[#032D60] text-white' 
                : 'text-gray-600 hover:bg-gray-200'
            }`}
            title="Edit Mode"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('preview')}
            className={`p-1.5 rounded transition-colors ${
              viewMode === 'preview' 
                ? 'bg-[#032D60] text-white' 
                : 'text-gray-600 hover:bg-gray-200'
            }`}
            title="Preview Mode"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        <span className="text-xs text-gray-500">
          {viewMode === 'edit' ? 'Markdown syntax' : 'Preview'}
        </span>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-b border border-gray-300 border-t-0">
        {viewMode === 'edit' ? (
          <textarea
            ref={textareaRef}
            id={`text-${component.id}`}
            value={content}
            onChange={handleContentChange}
            rows={8}
            placeholder="Enter your text here...
Use Markdown formatting:
**bold** *italic* - lists
Click [Resource] to insert dynamic values"
            className="w-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#032D60] rounded-b resize-none font-mono text-sm"
          />
        ) : (
          <div 
            className="px-4 py-3 min-h-[200px] prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
            style={{
              lineHeight: '1.6',
              color: '#374151'
            }}
          />
        )}
      </div>

      {/* ✅ COMPACT: AI Rephrase Section */}
      <div className="bg-gray-50 border border-gray-300 rounded p-2">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowAISection(!showAISection)}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Rephrase with AI</span>
            {showAISection ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {aiGenerated && (
            <button
              onClick={handleUndoAI}
              className="flex items-center gap-1 px-2 py-0.5 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
              title="Undo AI"
            >
              <RotateCcw className="w-3 h-3" />
              Undo
            </button>
          )}
        </div>

        {/* Expanded AI Section */}
        {showAISection && (
          <div className="mt-2 space-y-2">
            {/* Prompt File Selector */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Prompt File
              </label>
              <select
                value={systemPromptSource}
                onChange={handlePromptFileChange}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">None</option>
                {promptFiles.map((file) => (
                  <option key={file.id} value={file.id}>
                    {file.name}
                  </option>
                ))}
              </select>
            </div>

            {/* System Prompt Display (Read-only, Compact) */}
            {systemPrompt && (
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  System Prompt
                </label>
                <div className="px-2 py-1.5 text-xs border border-gray-300 rounded bg-gray-100 text-gray-700 max-h-16 overflow-y-auto">
                  {systemPrompt}
                </div>
              </div>
            )}

            {/* User Prompt (Editable, Compact) */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                User Instructions (Optional)
              </label>
              <textarea
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="e.g., Also emphasize sustainability"
                rows={2}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                onClick={() => setShowAISection(false)}
                className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAIRephrase}
                disabled={isAIGenerating}
                className="flex items-center gap-1 px-2 py-1 text-xs bg-[#032D60] text-white rounded hover:bg-[#02244a] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAIGenerating ? (
                  <>
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3 h-3" />
                    <span>Generate</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ✅ COMPACT: AI Generated Badge */}
        {aiGenerated && !showAISection && (
          <div className="mt-1.5 pt-1.5 border-t border-gray-200">
            <div className="text-xs space-y-0.5">
              <div className="flex items-center gap-1 text-green-700 font-medium">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                AI Generation Enabled
              </div>
              {systemPrompt && (
                <div className="text-gray-600 pl-2.5">
                  System: {promptFiles.find(p => p.id === systemPromptSource)?.name}
                </div>
              )}
              {userPrompt && (
                <div className="text-gray-600 pl-2.5">
                  User: "{userPrompt}"
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map to Expression Button */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <Type className="w-3 h-3" />
          {isExpression ? 'Mapped to expression' : 'Static content'}
        </span>
        <Button
          variant={isExpression ? 'primary' : 'outline'}
          size="xs"
          onClick={handleMapToExpression}
        >
          <Link2 className="w-3 h-3 mr-1" />
          {isExpression ? 'Unmap Expression' : 'Map to Expression'}
        </Button>
      </div>

      {/* Resource Search Modal */}
      <ResourceSearchModal
        isOpen={showResourceModal}
        onClose={() => setShowResourceModal(false)}
        onInsert={handleResourceInsert}
      />

      {/* Expression Builder Modal */}
      {showExpressionBuilder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900">
                  Expression Builder
                </h3>
                <button
                  onClick={() => setShowExpressionBuilder(false)}
                  className="p-1 hover:bg-gray-200 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <div className="p-4">
                <ExpressionBuilder
                  apiBaseUrl="http://localhost:4001"
                  value={expressionValue}
                  onChange={handleExpressionChange}
                  onSave={handleExpressionSave}
                  showTestPanel={true}
                  placeholder="Click the settings icon to start building field expressions..."
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TextComponent;