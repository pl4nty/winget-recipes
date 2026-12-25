export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sibber5',
		repo: 'MicMuter',
	},
	urls: [
		'https://github.com/sibber5/MicMuter/releases/download/{github.rawTag}/MicMuter_v{version}_win-x64_Setup.exe',
	],
});
