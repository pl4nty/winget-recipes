export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'TinyGUI',
	},
	urls: [
		'https://github.com/chenjing1294/TinyGUI/releases/download/v{version}/TinyGUI-{version}.exe',
	],
});
