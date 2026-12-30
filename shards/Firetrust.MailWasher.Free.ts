import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Firetrust.MailWasher.Free', (version) => [
	`https://25fc482ddf92aa413bac-f38e90dc860e94d93d82757ea3e76c3d.ssl.cf2.rackcdn.com/downloads/mailwasher_free/mailwasher_pro_setup_${version.replaceAll('.', '_')}_free.exe`,
]);
