import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Omnissa.WorkspaceONE.Assist', (version) => [
	`https://packages.omnissa.com/winapps/WS1/Assist/Workspace_ONE_Assist_${version.replaceAll('.', '_')}.msi`,
]);
