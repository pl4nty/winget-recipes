export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'rocketmq-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/rocketmq-assistant-release/releases/download/v{version}/ROCKETMQ-{version}-windows.zip',
	],
});
