import React, { useState, useCallback } from 'react';
import { Undo2, Redo2, Download, Monitor, Tablet, Smartphone, Palette, Settings, Layout, Type, Square, Image, PaintBucket } from 'lucide-react';

// Zustand-like state management using React hooks
const useEditorStore = () => {
  const [config, setConfig] = useState({
    typography: {
      fontFamily: 'Inter',
      fontWeight: '400',
      fontSize: 16,
    },
    button: {
      borderRadius: 8,
      shadow: 'medium',
      alignment: 'center',
      backgroundColor: '#3B82F6',
      textColor: '#FFFFFF',
    },
    gallery: {
      alignment: 'center',
      spacing: 16,
      borderRadius: 12,
    },
    layout: {
      cardRadius: 16,
      padding: 24,
      backgroundColor: '#F9FAFB',
    },
    stroke: {
      color: '#E5E7EB',
      weight: 1,
    },
    activeLayout: 'layout1',
  });

  const [history, setHistory] = useState([config]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const updateConfig = useCallback((updates) => {
    setConfig(prev => {
      const newConfig = { ...prev, ...updates };
      setHistory(h => [...h.slice(0, historyIndex + 1), newConfig]);
      setHistoryIndex(i => i + 1);
      return newConfig;
    });
  }, [historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(i => i - 1);
      setConfig(history[historyIndex - 1]);
    }
  }, [historyIndex, history]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(i => i + 1);
      setConfig(history[historyIndex + 1]);
    }
  }, [historyIndex, history]);

  return { config, updateConfig, undo, redo, canUndo: historyIndex > 0, canRedo: historyIndex < history.length - 1 };
};

// Color Picker Component
const ColorPicker = ({ value, onChange, label }) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex gap-2 items-center">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-200"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
          placeholder="#000000"
        />
      </div>
    </div>
  );
};

// Slider Component
const Slider = ({ value, onChange, min, max, label, unit = 'px' }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-sm text-gray-500">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
      />
    </div>
  );
};

// Select Component
const Select = ({ value, onChange, options, label }) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
};

// Editor Panel
const EditorPanel = ({ config, updateConfig }) => {
  const [activeTab, setActiveTab] = useState('typography');

  const tabs = [
    { id: 'typography', icon: Type, label: 'Typography' },
    { id: 'button', icon: Square, label: 'Button' },
    { id: 'gallery', icon: Image, label: 'Gallery' },
    { id: 'layout', icon: Layout, label: 'Layout' },
    { id: 'stroke', icon: PaintBucket, label: 'Stroke' },
  ];

  const presets = [
    { name: 'Modern', theme: { button: { backgroundColor: '#3B82F6', borderRadius: 8 }, layout: { backgroundColor: '#F9FAFB' } } },
    { name: 'Minimal', theme: { button: { backgroundColor: '#000000', borderRadius: 0 }, layout: { backgroundColor: '#FFFFFF' } } },
    { name: 'Bold', theme: { button: { backgroundColor: '#EF4444', borderRadius: 24 }, layout: { backgroundColor: '#FEF2F2' } } },
    { name: 'Elegant', theme: { button: { backgroundColor: '#8B5CF6', borderRadius: 12 }, layout: { backgroundColor: '#FAF5FF' } } },
  ];

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* Preset Themes */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-4 h-4 text-gray-600" />
          <h3 className="text-sm font-semibold text-gray-900">Quick Presets</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {presets.map(preset => (
            <button
              key={preset.name}
              onClick={() => updateConfig(preset.theme)}
              className="px-3 py-2 text-xs font-medium bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 rounded-lg transition-all"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-2 border-b border-gray-200 overflow-x-auto">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {activeTab === 'typography' && (
          <>
            <Select
              label="Font Family"
              value={config.typography.fontFamily}
              onChange={(v) => updateConfig({ typography: { ...config.typography, fontFamily: v } })}
              options={[
                { value: 'Inter', label: 'Inter' },
                { value: 'Roboto', label: 'Roboto' },
                { value: 'Poppins', label: 'Poppins' },
                { value: 'Lato', label: 'Lato' },
                { value: 'Montserrat', label: 'Montserrat' },
              ]}
            />
            <Select
              label="Font Weight"
              value={config.typography.fontWeight}
              onChange={(v) => updateConfig({ typography: { ...config.typography, fontWeight: v } })}
              options={[
                { value: '300', label: 'Light (300)' },
                { value: '400', label: 'Regular (400)' },
                { value: '500', label: 'Medium (500)' },
                { value: '600', label: 'Semibold (600)' },
                { value: '700', label: 'Bold (700)' },
              ]}
            />
            <Slider
              label="Font Size"
              value={config.typography.fontSize}
              onChange={(v) => updateConfig({ typography: { ...config.typography, fontSize: v } })}
              min={10}
              max={60}
            />
          </>
        )}

        {activeTab === 'button' && (
          <>
            <Slider
              label="Border Radius"
              value={config.button.borderRadius}
              onChange={(v) => updateConfig({ button: { ...config.button, borderRadius: v } })}
              min={0}
              max={50}
            />
            <Select
              label="Shadow"
              value={config.button.shadow}
              onChange={(v) => updateConfig({ button: { ...config.button, shadow: v } })}
              options={[
                { value: 'none', label: 'None' },
                { value: 'small', label: 'Small' },
                { value: 'medium', label: 'Medium' },
                { value: 'large', label: 'Large' },
              ]}
            />
            <Select
              label="Alignment"
              value={config.button.alignment}
              onChange={(v) => updateConfig({ button: { ...config.button, alignment: v } })}
              options={[
                { value: 'left', label: 'Left' },
                { value: 'center', label: 'Center' },
                { value: 'right', label: 'Right' },
              ]}
            />
            <ColorPicker
              label="Background Color"
              value={config.button.backgroundColor}
              onChange={(v) => updateConfig({ button: { ...config.button, backgroundColor: v } })}
            />
            <ColorPicker
              label="Text Color"
              value={config.button.textColor}
              onChange={(v) => updateConfig({ button: { ...config.button, textColor: v } })}
            />
          </>
        )}

        {activeTab === 'gallery' && (
          <>
            <Select
              label="Gallery Alignment"
              value={config.gallery.alignment}
              onChange={(v) => updateConfig({ gallery: { ...config.gallery, alignment: v } })}
              options={[
                { value: 'left', label: 'Grid Left' },
                { value: 'center', label: 'Grid Center' },
                { value: 'right', label: 'Grid Right' },
              ]}
            />
            <Slider
              label="Spacing"
              value={config.gallery.spacing}
              onChange={(v) => updateConfig({ gallery: { ...config.gallery, spacing: v } })}
              min={0}
              max={48}
            />
            <Slider
              label="Border Radius"
              value={config.gallery.borderRadius}
              onChange={(v) => updateConfig({ gallery: { ...config.gallery, borderRadius: v } })}
              min={0}
              max={32}
            />
          </>
        )}

        {activeTab === 'layout' && (
          <>
            <Slider
              label="Card Corner Radius"
              value={config.layout.cardRadius}
              onChange={(v) => updateConfig({ layout: { ...config.layout, cardRadius: v } })}
              min={0}
              max={48}
            />
            <Slider
              label="Container Padding"
              value={config.layout.padding}
              onChange={(v) => updateConfig({ layout: { ...config.layout, padding: v } })}
              min={0}
              max={64}
            />
            <ColorPicker
              label="Section Background"
              value={config.layout.backgroundColor}
              onChange={(v) => updateConfig({ layout: { ...config.layout, backgroundColor: v } })}
            />
          </>
        )}

        {activeTab === 'stroke' && (
          <>
            <ColorPicker
              label="Stroke Color"
              value={config.stroke.color}
              onChange={(v) => updateConfig({ stroke: { ...config.stroke, color: v } })}
            />
            <Slider
              label="Stroke Weight"
              value={config.stroke.weight}
              onChange={(v) => updateConfig({ stroke: { ...config.stroke, weight: v } })}
              min={0}
              max={8}
            />
          </>
        )}
      </div>
    </div>
  );
};

// Preview Component with Layout 1
const PreviewLayout1 = ({ config }) => {
  const shadowClass = {
    none: 'shadow-none',
    small: 'shadow-sm',
    medium: 'shadow-md',
    large: 'shadow-lg',
  };

  const alignmentClass = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  return (
    <div 
      className="min-h-full p-8"
      style={{ 
        backgroundColor: config.layout.backgroundColor,
        fontFamily: config.typography.fontFamily,
        fontSize: `${config.typography.fontSize}px`,
        fontWeight: config.typography.fontWeight,
      }}
    >
      <div 
        className="max-w-5xl mx-auto bg-white overflow-hidden"
        style={{
          borderRadius: `${config.layout.cardRadius}px`,
          padding: `${config.layout.padding}px`,
          border: `${config.stroke.weight}px solid ${config.stroke.color}`,
        }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Creative Portfolio</h1>
          <p className="text-gray-600">Showcasing exceptional design work</p>
        </div>

        {/* Gallery */}
        <div 
          className="grid grid-cols-3 mb-8"
          style={{ 
            gap: `${config.gallery.spacing}px`,
            justifyContent: config.gallery.alignment === 'left' ? 'start' : config.gallery.alignment === 'right' ? 'end' : 'center',
          }}
        >
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div 
              key={i}
              className="aspect-square bg-gradient-to-br from-blue-400 to-purple-600"
              style={{ borderRadius: `${config.gallery.borderRadius}px` }}
            />
          ))}
        </div>

        {/* Button */}
        <div className={`flex ${alignmentClass[config.button.alignment]}`}>
          <button
            className={`px-8 py-3 font-semibold transition-transform hover:scale-105 ${shadowClass[config.button.shadow]}`}
            style={{
              backgroundColor: config.button.backgroundColor,
              color: config.button.textColor,
              borderRadius: `${config.button.borderRadius}px`,
            }}
          >
            View Full Portfolio
          </button>
        </div>
      </div>
    </div>
  );
};

// Preview Component with Layout 2
const PreviewLayout2 = ({ config }) => {
  const shadowClass = {
    none: 'shadow-none',
    small: 'shadow-sm',
    medium: 'shadow-md',
    large: 'shadow-lg',
  };

  const alignmentClass = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  return (
    <div 
      className="min-h-full p-8"
      style={{ 
        backgroundColor: config.layout.backgroundColor,
        fontFamily: config.typography.fontFamily,
        fontSize: `${config.typography.fontSize}px`,
        fontWeight: config.typography.fontWeight,
      }}
    >
      <div 
        className="max-w-6xl mx-auto"
        style={{ padding: `${config.layout.padding}px` }}
      >
        {/* Hero Section */}
        <div 
          className="bg-white mb-6 overflow-hidden"
          style={{
            borderRadius: `${config.layout.cardRadius}px`,
            border: `${config.stroke.weight}px solid ${config.stroke.color}`,
            padding: `${config.layout.padding * 1.5}px`,
          }}
        >
          <h1 className="text-4xl font-bold mb-4">Design Excellence</h1>
          <p className="text-gray-600 mb-6">Experience the art of modern design through our curated collection</p>
          
          <div className={`flex ${alignmentClass[config.button.alignment]} mb-6`}>
            <button
              className={`px-10 py-4 font-semibold transition-all hover:scale-105 ${shadowClass[config.button.shadow]}`}
              style={{
                backgroundColor: config.button.backgroundColor,
                color: config.button.textColor,
                borderRadius: `${config.button.borderRadius}px`,
              }}
            >
              Explore Projects
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div 
          className="grid grid-cols-2"
          style={{ gap: `${config.gallery.spacing}px` }}
        >
          {[1, 2, 3, 4].map(i => (
            <div 
              key={i}
              className="bg-white overflow-hidden"
              style={{
                borderRadius: `${config.layout.cardRadius}px`,
                border: `${config.stroke.weight}px solid ${config.stroke.color}`,
              }}
            >
              <div 
                className="aspect-video bg-gradient-to-br from-purple-400 to-pink-600"
                style={{ borderRadius: `${config.gallery.borderRadius}px ${config.gallery.borderRadius}px 0 0` }}
              />
              <div style={{ padding: `${config.layout.padding * 0.75}px` }}>
                <h3 className="font-semibold mb-1">Project {i}</h3>
                <p className="text-sm text-gray-500">Creative work</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Top Toolbar
const TopToolbar = ({ config, updateConfig, undo, redo, canUndo, canRedo, deviceMode, setDeviceMode }) => {
  const exportJSON = () => {
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ui-config.json';
    a.click();
  };

  return (
    <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <Settings className="w-5 h-5 text-blue-600" />
        <h1 className="text-lg font-bold text-gray-900">Dynamic UI Editor</h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Undo/Redo */}
        <button
          onClick={undo}
          disabled={!canUndo}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
          title="Undo"
        >
          <Undo2 className="w-5 h-5" />
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
          title="Redo"
        >
          <Redo2 className="w-5 h-5" />
        </button>

        <div className="w-px h-6 bg-gray-300 mx-2" />

        {/* Device Mode */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setDeviceMode('desktop')}
            className={`p-2 rounded ${deviceMode === 'desktop' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
            title="Desktop"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeviceMode('tablet')}
            className={`p-2 rounded ${deviceMode === 'tablet' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
            title="Tablet"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`p-2 rounded ${deviceMode === 'mobile' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
            title="Mobile"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        <div className="w-px h-6 bg-gray-300 mx-2" />

        {/* Layout Switch */}
        <button
          onClick={() => updateConfig({ activeLayout: config.activeLayout === 'layout1' ? 'layout2' : 'layout1' })}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm"
        >
          Switch Layout
        </button>

        {/* Export */}
        <button
          onClick={exportJSON}
          className="p-2 rounded-lg hover:bg-gray-100"
          title="Export JSON"
        >
          <Download className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// Main App
export default function App() {
  const { config, updateConfig, undo, redo, canUndo, canRedo } = useEditorStore();
  const [deviceMode, setDeviceMode] = useState('desktop');

  const deviceWidth = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <TopToolbar
        config={config}
        updateConfig={updateConfig}
        undo={undo}
        redo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        deviceMode={deviceMode}
        setDeviceMode={setDeviceMode}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Panel */}
        <div className="w-80 flex-shrink-0">
          <EditorPanel config={config} updateConfig={updateConfig} />
        </div>

        {/* Preview Panel */}
        <div className="flex-1 overflow-auto bg-gray-100 p-8">
          <div 
            className="mx-auto bg-white shadow-2xl transition-all duration-300"
            style={{ 
              width: deviceWidth[deviceMode],
              minHeight: '100%',
            }}
          >
            {config.activeLayout === 'layout1' ? (
              <PreviewLayout1 config={config} />
            ) : (
              <PreviewLayout2 config={config} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}