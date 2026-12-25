export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'garnet-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/garnet-assistant-release/releases/download/v{version}/GA-{version}-windows.zip',
	],
});
