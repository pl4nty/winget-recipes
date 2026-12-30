import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Crestron.AirMedia', (version) => [
	`https://www.crestron.com/software_files_public/am-100/airmedia_windows_${version}_unified.exe`,
	`https://www.crestron.com/software_files_public/am-100/airmedia_windows_${version}.msi`,
]);
