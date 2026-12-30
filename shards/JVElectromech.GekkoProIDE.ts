import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('JVElectromech.GekkoProIDE', (version) => [
	`https://gekko.claudeclaw.com/public-installers/Gekko-Pro-IDE-Setup-${version}.exe`,
]);
