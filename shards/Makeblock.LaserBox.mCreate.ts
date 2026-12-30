import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Makeblock.LaserBox.mCreate', (version) => [
	`https://laserbox.oss-cn-shenzhen.aliyuncs.com/software/mcreate/Laserbox_for_mCreate-v${version}.050802.exe`,
]);
