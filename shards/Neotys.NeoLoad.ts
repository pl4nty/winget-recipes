import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Neotys.NeoLoad', (version) => [
	`https://d24mnm5myvorwj.cloudfront.net/documents/download/neoload/v${version.replace(/\.\d+$/, '')}/neoload_${version.replaceAll('.', '_')}_windows_x64.exe`,
]);
