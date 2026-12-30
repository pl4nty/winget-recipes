export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thomasschafer',
		repo: 'scooter',
	},
	urls: [
		'https://github.com/thomasschafer/scooter/releases/download/{github.rawTag}/scooter-{github.rawTag}-x86_64-pc-windows-msvc.zip',
	],
});
