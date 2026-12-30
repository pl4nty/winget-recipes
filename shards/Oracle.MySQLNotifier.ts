import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Oracle.MySQLNotifier', (version) => [
	`https://downloads.mysql.com/archives/get/p/36/file/mysql-notifier-${version}.msi`,
]);
