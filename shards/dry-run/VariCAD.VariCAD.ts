import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('VariCAD.VariCAD', (version) => [
	`https://upgrade.varicad.com/files/VariCAD${version}.exe`,
]);
