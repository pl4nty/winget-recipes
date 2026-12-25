export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PSerban93',
		repo: 'Achievements',
	},
	urls: [
		'https://github.com/PSerban93/Achievements/releases/download/{version}/Achievements-Setup-{version}.exe',
	],
});
