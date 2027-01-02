import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('LamantineSoftware.StickyPassword', (version) => [
	`https://downloads.stickypassword.com/files/SP7/StickyPassword_rev${version.replaceAll('.', '')}.exe`,
]);
