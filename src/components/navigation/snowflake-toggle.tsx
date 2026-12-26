import { Snowflake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { setSeasonalEnabled, useSeasonalEnabled } from '@/lib/seasonal-preference';

export function SnowflakeToggle() {
  const enabled = useSeasonalEnabled();
  const label = enabled ? 'Turn off seasonal animation' : 'Turn on seasonal animation';
  return <Button variant="source" size="source" className="library-icon-control library-snowflake-control"
    aria-label={label} title={label} aria-pressed={enabled} onClick={() => setSeasonalEnabled(!enabled)}>
    <Snowflake aria-hidden="true" />
    {!enabled && <span className="snowflake-off-mark" aria-hidden="true" />}
  </Button>;
}