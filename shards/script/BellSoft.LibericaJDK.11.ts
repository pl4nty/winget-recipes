import { liberica } from '../../scripts/shards-lib/BellSoft';

// Upstream JDK versions are the MSI ProductVersion (11.0.33.10005).
export default liberica(11, 'jdk', { display: true, releaseNotes: true });
