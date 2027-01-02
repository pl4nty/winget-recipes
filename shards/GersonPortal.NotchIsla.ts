export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UtilityForCoders',
		repo: 'Nocho',
	},
	urls: [
		'https://github.com/UtilityForCoders/Nocho/releases/download/v{version}/notch-isla-setup-{version}.exe',
	],
});
