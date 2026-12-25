export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnalyseDeCircuit',
		repo: 'oxideterm',
	},
	urls: [
		'https://github.com/AnalyseDeCircuit/oxideterm/releases/download/{github.rawTag}/OxideTerm_{version}_windows_arm64-setup.exe',
		'https://github.com/AnalyseDeCircuit/oxideterm/releases/download/{github.rawTag}/OxideTerm_{version}_windows_x64-setup.exe',
	],
});
