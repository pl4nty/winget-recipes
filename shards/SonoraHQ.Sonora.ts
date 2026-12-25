export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sonorahq',
		repo: 'sonora',
	},
	urls: [
		'https://github.com/sonorahq/sonora/releases/download/{github.rawTag}/Sonora-Setup.exe',
		'https://github.com/sonorahq/sonora/releases/download/{github.rawTag}/Sonora-Setup.exe',
		'https://github.com/sonorahq/sonora/releases/download/{github.rawTag}/Sonora-Setup-arm64.exe',
		'https://github.com/sonorahq/sonora/releases/download/{github.rawTag}/Sonora-Setup-arm64.exe',
	],
});
