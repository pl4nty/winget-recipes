export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-goal',
		repo: 'launcher',
	},
	urls: [
		'https://github.com/open-goal/launcher/releases/download/{github.rawTag}/OpenGOAL-Launcher_{version}_x64_en-US.msi',
	],
});
