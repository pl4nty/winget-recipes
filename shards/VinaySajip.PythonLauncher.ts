import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('VinaySajip.PythonLauncher', (version) => [
	`https://bitbucket.org/vinay.sajip/pylauncher/downloads/launcher-${version}.msi`,
	`https://bitbucket.org/vinay.sajip/pylauncher/downloads/launcher-${version}.amd64.msi`,
]);
