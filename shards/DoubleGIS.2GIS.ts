import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('DoubleGIS.2GIS', (version) => [
	`https://download.2gis.com/arhives/2GISShell-${version}.msi`,
]);
