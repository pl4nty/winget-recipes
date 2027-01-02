import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Lightform.LightformCreator', (version) => [
	`https://software.webservices.lumenous3d.com/app/Lightform-${version}-release-public-win.msi`,
]);
