export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'OPCUAClientSimulator-release',
	},
	urls: [
		'https://github.com/chenjing1294/OPCUAClientSimulator-release/releases/download/v{version}/OpcUaClientSimulator-{version}-windows.zip',
	],
});
