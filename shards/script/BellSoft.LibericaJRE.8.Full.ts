import { liberica } from '../../scripts/shards-lib/BellSoft';

// Upstream versions are the MSI ProductVersion (8.0.514.5).
export default liberica(8, 'jre-full', { display: true, releaseNotes: true });
