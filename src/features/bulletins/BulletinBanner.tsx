import { isCalcTabId } from '../../lib/constants';
import { catalogForTab } from './catalog';
import { useNavigation } from '../../context/NavigationContext';

export function BulletinBanner({ tab }: { tab: string }) {
  const item = catalogForTab(tab);
  const { openBulletin } = useNavigation();
  if (!item) return null;

  return (
    <button
      type="button"
      className="bulletin-banner"
      onClick={() => openBulletin(item.id, isCalcTabId(item.id) ? item.id : undefined)}
    >
      <span>
        <span className="bulletin-banner-kicker">Field Bulletin · {item.readMinutes} min read</span>
        <span className="bulletin-banner-title">Read {item.sectionLabel} Bulletin</span>
      </span>
      <span className="bulletin-banner-go" aria-hidden="true">
        →
      </span>
    </button>
  );
}
