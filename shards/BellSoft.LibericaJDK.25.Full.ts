import { liberica } from '../scripts/shards-lib/BellSoft';

// Upstream JDK versions are the MSI ProductVersion (25.0.5.10005).
export default liberica(25, 'jdk-full', { display: true, releaseNotes: true });
