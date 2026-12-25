export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Valkirie',
		repo: 'HandheldCompanion',
	},
	urls: [
		'https://github.com/Valkirie/HandheldCompanion/releases/download/{version}/HandheldCompanion-{version}.exe',
	],
});
