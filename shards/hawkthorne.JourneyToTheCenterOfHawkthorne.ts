export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hawkthorne',
		repo: 'hawkthorne-journey',
	},
	urls: [
		'https://github.com/hawkthorne/hawkthorne-journey/releases/download/{github.rawTag}/hawkthorne-win32.zip',
		'https://github.com/hawkthorne/hawkthorne-journey/releases/download/{github.rawTag}/hawkthorne-win64.zip',
	],
});
