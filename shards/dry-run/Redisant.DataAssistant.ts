export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'data-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/data-assistant-release/releases/download/v{version}/DA-{version}-windows.zip',
	],
});
