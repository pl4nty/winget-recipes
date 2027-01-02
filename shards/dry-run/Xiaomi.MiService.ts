import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Xiaomi.MiService', (version) => [
	`https://cdn.cnbj1.fds.api.mi-img.com/download/miservice/MiService_master_${version}_340c68d3.exe`,
]);
