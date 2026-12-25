export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quantumauth-io',
		repo: 'quantum-auth-client',
	},
	urls: [
		'https://github.com/quantumauth-io/quantum-auth-client/releases/download/{github.rawTag}/QuantumAuth-Setup-{version}-x64.exe',
	],
});
