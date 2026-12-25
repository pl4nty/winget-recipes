export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tyroger',
		repo: 'Suivora-releases',
	},
	urls: [
		'https://github.com/tyroger/Suivora-releases/releases/download/{github.rawTag}/Capiory_{version}_x64-setup.exe',
		'https://github.com/tyroger/Suivora-releases/releases/download/{github.rawTag}/Capiory_{version}_x64_en-US.msi',
	],
});
