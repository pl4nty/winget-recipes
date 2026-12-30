import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SinhanBank.DdangyoOrder', (version) => [
	`https://updateofd.ddangyo.com/o2o/upt/cm/N23/Installer/SHAgent-${version}-Setup.exe`,
]);
