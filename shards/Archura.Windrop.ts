export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AybarsBarut',
		repo: 'Archura-Windrop',
	},
	urls: [
		'https://github.com/AybarsBarut/Archura-Windrop/releases/download/{github.rawTag}/Archura-Windrop-Setup-v{version}-win-x64.exe',
	],
});
