export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yafp',
		repo: 'ttth',
	},
	urls: [
		'https://github.com/yafp/ttth/releases/download/{github.rawTag}/ttth-{version}-win-installer.exe',
	],
});
