import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('MIT.CertAid', (version) => [
	`https://downloads.mit.edu/released/certaid/certaid-win-${version.replace(/\.0$/, '').replaceAll('.', '_')}.msi`,
]);
