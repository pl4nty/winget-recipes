import { liberica } from '../scripts/shards-lib/BellSoft';

// Upstream versions are not the MSI ProductVersion (26.0.2.10001) but 26.0.2.101.
export default liberica(26, 'jdk-full', { fourPart: true, releaseNotes: true });
