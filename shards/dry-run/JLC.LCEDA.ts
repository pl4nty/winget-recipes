import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('JLC.LCEDA', (version) => [
	`https://image.lceda.cn/files/lceda-windows-x64-${version}.exe`,
]);
