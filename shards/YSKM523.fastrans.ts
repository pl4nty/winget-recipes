export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YSKM523',
		repo: 'fastrans',
	},
	urls: [
		'https://github.com/YSKM523/fastrans/releases/download/v{version}/fastrans-v{version}-setup.exe',
	],
});
