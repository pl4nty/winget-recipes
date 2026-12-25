export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'pulsar-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/pulsar-assistant-release/releases/download/v{version}/PA-{version}-windows.zip',
	],
});
