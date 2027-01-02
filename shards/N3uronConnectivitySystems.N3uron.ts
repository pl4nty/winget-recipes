import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('N3uronConnectivitySystems.N3uron', (version) => [
	`https://binaries.n3uron.com/release/n3uron-setup-${version}-x86_64-win32-msvc-261222.1624.exe`,
]);
