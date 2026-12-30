import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SoftOrbits.MSGToPDFConverter', (version) => [
	`https://download.softorbits.com/filesNew/v/${version}/MsgToPdf.exe`,
]);
