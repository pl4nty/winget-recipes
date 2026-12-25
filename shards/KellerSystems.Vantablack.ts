export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KELLERBABG',
		repo: 'Vantablack',
	},
	urls: [
		'https://github.com/KELLERBABG/Vantablack/releases/download/{github.rawTag}/ggn-{version}-windows-setup.exe',
	],
});
