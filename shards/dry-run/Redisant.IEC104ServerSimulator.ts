export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'IEC104ServerSimulator-release',
	},
	urls: [
		'https://github.com/chenjing1294/IEC104ServerSimulator-release/releases/download/v{version}/IEC104ServerSimulator-{version}-windows.zip',
	],
});
