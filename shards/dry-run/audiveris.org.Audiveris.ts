export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Audiveris',
		repo: 'audiveris',
	},
	urls: [
		'https://github.com/Audiveris/audiveris/releases/download/{github.rawTag}/Audiveris-{version}-windows-x86_64.msi',
	],
});
