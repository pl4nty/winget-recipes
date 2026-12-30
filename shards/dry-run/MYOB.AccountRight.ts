import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('MYOB.AccountRight', (version) => [
	`https://download.myob.com/arl/msi/MYOB_AccountRight_Client_20${version.replace(/\.0$/, '')}.msi`,
]);
