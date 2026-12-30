import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('TwonotesAudioEngineering.TorpedoRemote', (version) => [
	`https://public-downloads.two-notes.com/setups/remote/Torpedo_Remote_${version}_x64_Setup.exe`,
	`https://public-downloads.two-notes.com/setups/remote/Torpedo_Remote_${version}_x86_Setup.exe`,
]);
