import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('InputIT.LockdownAlert', (version) => [
	`https://app.lockdownalert.co.uk/msi/LockdownAlert-${version}.msi`,
]);
