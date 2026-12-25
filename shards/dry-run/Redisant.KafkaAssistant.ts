export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'kafka-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/kafka-assistant-release/releases/download/v{version}/KA-{version}-windows.zip',
	],
});
