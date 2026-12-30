import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('DolphinEmulator.Dolphin', (version) => [
	`https://dl-mirror.dolphin-emu.org/${version}/dolphin-x64-${version}.exe`,
]);
