export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^ZA-(\d+(?:\.\d+)+)-windows\.zip$/im,
		).groups[0],
	github: {
		owner: 'chenjing1294',
		repo: 'zookeeper-assistant-release',
		method: 'api-latest',
		assetRegex: /^ZA-[\d.]+-windows\.zip$/i,
	},
});
