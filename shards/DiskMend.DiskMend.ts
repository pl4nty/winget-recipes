export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mhrgndz',
		repo: 'diskmend-releases',
	},
	urls: [
		'https://github.com/mhrgndz/diskmend-releases/releases/download/v{version}/DiskMend-Setup-{version}.exe',
		'https://github.com/mhrgndz/diskmend-releases/releases/download/v{version}/DiskMend-Setup-x86-{version}.exe',
	],
});
