import { liberica } from '../scripts/shards-lib/BellSoft';

// Upstream JDK versions are the MSI ProductVersion (8.0.514.5).
export default liberica(8, 'jdk-full', { display: true, releaseNotes: true });
