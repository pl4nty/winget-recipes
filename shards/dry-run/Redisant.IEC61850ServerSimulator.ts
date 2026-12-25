export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'iec61850-server-simulator-release',
	},
	urls: [
		'https://github.com/chenjing1294/iec61850-server-simulator-release/releases/download/v{version}/IEC61850ServerSimulator-{version}-windows.zip',
	],
});
