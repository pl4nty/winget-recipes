import { liberica } from '../../scripts/shards-lib/BellSoft';

// Upstream JDK versions are the MSI ProductVersion (17.0.21.10005).
export default liberica(17, 'jdk-full', { display: true, releaseNotes: true });
