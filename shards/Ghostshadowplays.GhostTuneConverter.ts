export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ghostshadowplays',
		repo: 'GhostTune-Converter',
	},
	urls: [
		'https://github.com/Ghostshadowplays/GhostTune-Converter/releases/download/{github.rawTag}/GhostTuneConverter.exe',
	],
});
