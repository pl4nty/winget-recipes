import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Baidu.KuKuAI',
	(version) => [
		`https://issuecdn.baidupcs.com/issue/netdisk/PCGenFlowPro/${version}.101/KukuAI_${version}.101.exe`,
	],
	{ overrides: { Architecture: 'x64' } },
);
