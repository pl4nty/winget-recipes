import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('NewGenerationAcademy.NGADesktop', (version) => [
	`https://api.amashuri.com/desktop/files/${version}/NGA_${version}_x64-setup.exe`,
]);
