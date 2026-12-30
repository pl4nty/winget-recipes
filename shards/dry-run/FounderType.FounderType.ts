import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('FounderType.FounderType', (version) => [
	`https://cdn13zk.foundertype.com/fclient/pro/windows/${version}/FounderClient_x86_${version}.exe`,
	`https://cdn13zk.foundertype.com/fclient/pro/windows/${version}/FounderClient_${version}.exe`,
]);
