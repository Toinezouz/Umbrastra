import { useState } from 'react';
import { useI18n } from '../../i18n/index.js';
import { Icon } from '../ui/Icon.js';
import { IconButton } from '../ui/IconButton.js';
import { Button } from '../ui/Button.js';
import { LanguageSwitch } from '../ui/LanguageSwitch.js';
import { BrandMark } from '../ui/BrandMark.js';
import { ThemeSwitch } from '../ui/ThemeSwitch.js';
import { ContrastSwitch } from '../ui/ContrastSwitch.js';
import { Garland } from '../ui/Garland.js';
import { currentSeason } from '../../lib/season.js';
import type { Theme } from '../../lib/theme.js';

export interface GameHeaderProps {
  roomCode: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  theme: Theme;
  onThemeChange: (value: Theme) => void;
  highContrast: boolean;
  onContrastChange: (value: boolean) => void;
  onOpenHelp: () => void;
  onOpenSheet: () => void;
  onLeave: () => void;
  /** The call button: always at hand during the game. */
  onAnnounce?: () => void;
  announceDisabled?: boolean;
  showSheetButton: boolean;
  online: boolean;
}

/** Game header: brand, room code, tools and the call button. */
export function GameHeader({
  roomCode,
  soundEnabled,
  onToggleSound,
  theme,
  onThemeChange,
  highContrast,
  onContrastChange,
  onOpenHelp,
  onOpenSheet,
  onLeave,
  onAnnounce,
  announceDisabled = false,
  showSheetButton,
  online,
}: GameHeaderProps): JSX.Element {
  const { t } = useI18n();
  // On a phone the secondary tools fold into one "more" button, to leave
  // the screen to the game. On larger screens they are simply all shown.
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="game-header">
      {currentSeason() === 'christmas' ? <Garland className="game-header__garland" /> : null}
      <div className="game-header__brand">
        <BrandMark size="sm" />
        <span className="game-header__code">
          <span className="visually-hidden">{t('header.roomCode')}</span>
          {roomCode}
        </span>
        <span className={`game-header__net ${online ? 'is-online' : 'is-offline'}`} role="status">
          {online ? t('header.online') : t('header.reconnecting')}
        </span>
      </div>

      <div className="game-header__tools">
        {onAnnounce ? (
          <Button
            variant="gold"
            onClick={onAnnounce}
            disabled={announceDisabled}
            data-testid="announce-button"
          >
            <Icon name="star" size={18} /> {t('header.announce')}
          </Button>
        ) : null}
        {showSheetButton ? (
          <Button variant="secondary" onClick={onOpenSheet} data-testid="open-sheet">
            <Icon name="chart" size={18} /> {t('header.sheet')}
          </Button>
        ) : null}
        <IconButton
          className="game-header__more"
          label={t('header.more')}
          aria-expanded={moreOpen}
          aria-controls="game-header-extras"
          data-testid="tools-toggle"
          onClick={() => {
            setMoreOpen((open) => !open);
          }}
        >
          <Icon name={moreOpen ? 'close' : 'more'} />
        </IconButton>
        <div
          id="game-header-extras"
          className={`game-header__extras ${moreOpen ? 'is-open' : ''}`.trim()}
        >
          <LanguageSwitch compact />
          <ThemeSwitch compact value={theme} onChange={onThemeChange} />
          <ContrastSwitch compact value={highContrast} onChange={onContrastChange} />
          <IconButton
            label={soundEnabled ? t('header.soundOn') : t('header.soundOff')}
            aria-pressed={soundEnabled}
            onClick={onToggleSound}
          >
            <Icon name={soundEnabled ? 'sound' : 'mute'} />
          </IconButton>
          <IconButton label={t('header.help')} onClick={onOpenHelp}>
            <Icon name="help" />
          </IconButton>
          <IconButton label={t('header.quit')} onClick={onLeave} data-testid="leave-game">
            <Icon name="leave" />
          </IconButton>
        </div>
      </div>
    </header>
  );
}
