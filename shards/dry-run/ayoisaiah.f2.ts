export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ayoisaiah',
		repo: 'f2',
	},
	urls: [
		'https://github.com/ayoisaiah/f2/releases/download/v{version}/f2_{version}_windows_amd64.zip',
		'https://github.com/ayoisaiah/f2/releases/download/v{version}/f2_{version}_windows_386.zip',
	],
});
