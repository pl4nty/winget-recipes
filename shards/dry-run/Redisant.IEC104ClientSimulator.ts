export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'IEC104ClientSimulator-release',
	},
	urls: [
		'https://github.com/chenjing1294/IEC104ClientSimulator-release/releases/download/v{version}/IEC104ClientSimulator-{version}-windows.zip',
	],
});
