import { liberica } from '../scripts/shards-lib/BellSoft';

// Upstream JDK versions are the MSI ProductVersion (21.0.13.10005).
export default liberica(11, 'jdk-lite', { display: true });
