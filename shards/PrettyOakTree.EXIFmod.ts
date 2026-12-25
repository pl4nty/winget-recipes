export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prettyoaktree',
		repo: 'exifmod',
	},
	urls: [
		'https://github.com/prettyoaktree/exifmod/releases/download/v{version}/EXIFmod-{version}-setup.exe',
	],
});
