import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Microsoft.Promptflow', (version) => [
	`https://promptflowartifact.blob.core.windows.net/msi-installer/promptflow-${version}.msi`,
]);
