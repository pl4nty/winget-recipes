export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esquillaxsoft-cloud',
		repo: 'audio-switcher',
	},
	urls: [
		'https://github.com/esquillaxsoft-cloud/audio-switcher/releases/download/{github.rawTag}/AudioSwitcher-standalone.exe',
	],
});
