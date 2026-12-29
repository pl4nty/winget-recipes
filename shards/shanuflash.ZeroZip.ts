export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shanuflash',
		repo: 'zerozip',
	},
	urls: [
		'https://github.com/shanuflash/zerozip/releases/download/v{version}/ZeroZip-{version}-setup.exe',
	],
});
