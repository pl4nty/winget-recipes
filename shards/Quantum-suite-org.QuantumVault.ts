export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Quantum-Suite-org',
		repo: 'quantum-vault',
	},
	urls: [
		'https://github.com/Quantum-Suite-org/quantum-vault/releases/download/v{version}/QuantumVault-Setup-{version}.exe',
	],
});
