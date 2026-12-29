export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'b00nz',
		repo: 'mVolt',
	},
	urls: [
		'https://github.com/b00nz/mVolt/releases/download/v{version}/mVolt+.exe',
	],
});
