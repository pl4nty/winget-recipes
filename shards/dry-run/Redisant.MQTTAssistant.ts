export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'mqtt-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/mqtt-assistant-release/releases/download/v{version}/MA-{version}-windows.zip',
	],
});
