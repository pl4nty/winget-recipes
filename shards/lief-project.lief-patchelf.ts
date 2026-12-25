export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lief-project',
		repo: 'LIEF',
	},
	urls: [
		'https://github.com/lief-project/LIEF/releases/download/{github.rawTag}/LIEF-{version}-win64.zip',
		'https://github.com/lief-project/LIEF/releases/download/{github.rawTag}/LIEF-{version}-win32.zip',
	],
});
