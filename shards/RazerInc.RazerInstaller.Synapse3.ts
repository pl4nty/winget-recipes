import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('RazerInc.RazerInstaller.Synapse3', (version) => [
	`https://dl.razerzone.com/drivers/Synapse3/win/RazerSynapseInstaller_V${version}.exe`,
]);
