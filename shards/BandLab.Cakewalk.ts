import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('BandLab.Cakewalk', (version) => [
	`https://downloads.bandlab.com/cakewalk/CbB/${version}/Cakewalk_by_BandLab_Setup_${version}.exe`,
]);
