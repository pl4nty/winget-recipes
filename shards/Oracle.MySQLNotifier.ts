import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Oracle.MySQLNotifier', (version) => [
	`https://cdn.mysql.com/archives/mysql-notifier/mysql-notifier-${version}.msi`,
]);
