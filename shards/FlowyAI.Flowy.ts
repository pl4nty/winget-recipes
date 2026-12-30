import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('FlowyAI.Flowy', (version) => [
	`https://download.flowygpt.cn/${version}/FlowyAIPC-${version}-win-x64-setup.zip`,
]);
