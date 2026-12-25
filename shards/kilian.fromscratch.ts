export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kilian',
		repo: 'fromscratch',
	},
	urls: [
		'https://github.com/Kilian/fromscratch/releases/download/{github.rawTag}/FromScratch.Setup.{version}.exe',
	],
});
