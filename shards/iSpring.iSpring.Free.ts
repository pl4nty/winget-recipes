import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('iSpring.iSpring.Free', (version) => [
	`https://cdn4.ispringsolutions.com/download/11.3/106009/ispring_free_en_eu_x64_${version.replaceAll('.', '_')}_13122239_0.0.msi`,
]);
