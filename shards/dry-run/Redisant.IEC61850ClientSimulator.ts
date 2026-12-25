export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'iec61850-client-simulator-release',
	},
	urls: [
		'https://github.com/chenjing1294/iec61850-client-simulator-release/releases/download/v{version}/IEC61850ClientSimulator-{version}-windows.zip',
	],
});
