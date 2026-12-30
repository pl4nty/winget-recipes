import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('JLC.LCEDA.Pro', (version) => [
	`https://image.lceda.cn/files/lceda-pro-windows-x64-${version}.exe`,
	`https://image.lceda.cn/files/lceda-pro-windows-arm64-${version}.exe`,
]);
