export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cwdio',
		repo: 'cwdio',
	},
	urls: [
		'https://github.com/cwdio/cwdio/releases/download/{github.rawTag}/cwdio-{version}-win32-x64-portable.zip',
	],
});
