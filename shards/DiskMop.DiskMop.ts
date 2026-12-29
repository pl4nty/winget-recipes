export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mhrgndz',
		repo: 'diskmop-releases',
	},
	urls: [
		'https://github.com/mhrgndz/diskmop-releases/releases/download/v{version}/DiskMop-Setup-{version}.exe',
		'https://github.com/mhrgndz/diskmop-releases/releases/download/v{version}/DiskMop-Setup-x86-{version}.exe',
	],
});
