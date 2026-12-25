export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhoel-sherk',
		repo: 'VALVET',
	},
	urls: [
		'https://github.com/zhoel-sherk/VALVET/releases/download/{github.rawTag}/VALVET-{version}-windows-x64.zip',
	],
});
