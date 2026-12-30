import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Fortra.GoAnywhereOpenPGPStudio', (version) => [
	`https://static.goanywhere.com/releases/goanywhere/openpgpstudio/gapgpstudio${version.replaceAll('.', '_')}_windows-x64.exe`,
]);
