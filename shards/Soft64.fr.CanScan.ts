export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lob2018',
		repo: 'CanScan',
	},
	urls: [
		'https://github.com/Lob2018/CanScan/releases/download/v{version}/CanScan-{version}-x64-Setup.exe',
	],
});
