import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Borvid.HttpMasterExpress', (version) => [
	`https://www.httpmaster.net/downloads/httpmaster_exp_${version}.msi`,
]);
