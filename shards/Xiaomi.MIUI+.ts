import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Xiaomi.MIUI+', (version) => [
	`https://cdn.cnbj1.fds.api.mi-img.com/download/miaiot/AIoT_master_${version}_9eea650c.exe`,
]);
