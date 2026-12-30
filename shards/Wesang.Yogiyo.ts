import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Wesang.Yogiyo', (version) => [
	`https://apps.rpsyogiyo.io/win/go/${version}/GoYogiyo_Light_Installer_${version}.exe`,
]);
