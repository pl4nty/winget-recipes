import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Nvidia.DisplayIDFirmwareUpdater', (version) => [
	`https://us.download.nvidia.com/Windows/uefi/firmware/${version.replace(/\.0$/, '')}/NVIDIA_DisplayID_Firmware_Updater_${version.replace(/\.0$/, '')}-x64.exe`,
]);
