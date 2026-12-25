export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mtkennerly',
		repo: 'ludusavi',
	},
	urls: [
		'https://github.com/mtkennerly/ludusavi/releases/download/{github.rawTag}/ludusavi-{github.rawTag}-win64.zip',
		'https://github.com/mtkennerly/ludusavi/releases/download/{github.rawTag}/ludusavi-{github.rawTag}-win32.zip',
	],
});
