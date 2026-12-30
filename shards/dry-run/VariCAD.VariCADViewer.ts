import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('VariCAD.VariCADViewer', (version) => [
	`https://upgrade.varicad.com/files/VariCADViewer${version}.exe`,
]);
