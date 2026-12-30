import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('GEOSLOPE.GeoStudio', (version) => [
	`https://downloads.geoslope.com/installs/geostudio/GeoStudio-x64-${version}.msi`,
]);
