import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SparkleShare.SparkleShare', (version) => [
	`https://bitbucket.org/hbons/sparkleshare/downloads/sparkleshare-windows-${version.replace(/\.0$/, '')}.msi`,
]);
