import { Eye, Moon, Sun, Type } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export default function AccessibilityBar() {
  const {
    theme, colorblind, fontScale, toggleTheme, toggleColorblind,
    decreaseFont, resetFont, increaseFont,
  } = useAccessibility();

  return (
    <div className="accessibility-bar" aria-label="Preferências de acessibilidade">
      <span className="accessibility-label"><Eye size={16} aria-hidden="true" /> Acessibilidade</span>
      <div className="accessibility-controls">
        <button className="utility-button" type="button" onClick={toggleTheme} aria-pressed={theme === 'escuro'}>
          {theme === 'escuro' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          {theme === 'escuro' ? 'Modo claro' : 'Modo escuro'}
        </button>
        <button className="utility-button" type="button" onClick={toggleColorblind} aria-pressed={colorblind}>
          <Eye size={16} aria-hidden="true" /> Daltonismo {colorblind ? 'ativo' : 'inativo'}
        </button>
        <div className="font-controls" aria-label={`Tamanho de fonte atual: ${fontScale}%`}>
          <Type size={16} aria-hidden="true" />
          <button type="button" className="font-button" onClick={decreaseFont} aria-label="Diminuir tamanho da fonte" aria-pressed={fontScale === 87.5}>A−</button>
          <button type="button" className="font-button" onClick={resetFont} aria-label="Restaurar tamanho padrão da fonte" aria-pressed={fontScale === 100}>Padrão</button>
          <button type="button" className="font-button" onClick={increaseFont} aria-label="Aumentar tamanho da fonte" aria-pressed={fontScale >= 112.5}>A+</button>
        </div>
      </div>
    </div>
  );
}
