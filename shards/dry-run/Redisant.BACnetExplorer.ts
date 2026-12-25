export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'BACnetExplorer-release',
	},
	urls: [
		'https://github.com/chenjing1294/BACnetExplorer-release/releases/download/v{version}/BACnetExplorer-{version}-windows.zip',
	],
});
