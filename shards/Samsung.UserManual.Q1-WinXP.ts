import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Samsung.UserManual.Q1-WinXP', (version) => [
	`https://downloadcenter.samsung.com/content/UM/200903/20090313114217187/NP-Q1_Ultra_Premium_XP_v${version}_eng.exe`,
]);
