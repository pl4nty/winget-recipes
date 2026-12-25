export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mtkennerly',
		repo: 'shawl',
	},
	urls: [
		'https://github.com/mtkennerly/shawl/releases/download/{github.rawTag}/shawl-{github.rawTag}-win64.zip',
		'https://github.com/mtkennerly/shawl/releases/download/{github.rawTag}/shawl-{github.rawTag}-win32.zip',
	],
});
