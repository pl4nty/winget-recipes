export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://modelscope.cn/api/v1/aigc/flowbench/deps',
		regex: /FlowBench-(?<version>\d+(?:\.\d+)+)\.0-beta-(?<build>\d+)-(?<part2>\d+)\.exe/i,
	},
	urls: [
		'https://cdn-muse-cn-1.modelscope.cn/flowbench/release/win/FlowBench-{version}.0-beta-{captures.build}-{captures.part2}.exe',
	],
});
