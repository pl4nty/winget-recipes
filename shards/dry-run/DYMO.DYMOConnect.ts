import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('DYMO.DYMOConnect', (version) => [
	`https://dymoreleasecontent.blob.core.windows.net/dymo-release/DCDWIN/DCDSetup${version}-X64.exe`,
]);
