import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('DeepCarryAI.CarryCode', (version) => [
	`https://cdn.carrycode.ai/releases/${version}/carrycode-${version}-windows-x86_64.zip`,
]);
