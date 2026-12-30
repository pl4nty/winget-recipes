import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Nvidia.UEFIFirmwareUpdater40xx',
	(version) => [
		`https://us.download.nvidia.com/Windows/uefi/firmware/${version.replace(/\.0$/, '')}/NVIDIA_UEFI_Firmware_Updater_${version.replace(/\.0$/, '')}-x64.exe`,
	],
	{ fixed: 1 },
);
