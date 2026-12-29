export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nemu-x',
		repo: 'SwissKnife-for-MS-Graph',
	},
	urls: [
		'https://github.com/Nemu-x/SwissKnife-for-MS-Graph/releases/download/v{version}/SwissKnifeGraph-windows-amd64-installer.exe',
		'https://github.com/Nemu-x/SwissKnife-for-MS-Graph/releases/download/v{version}/SwissKnifeGraph-windows-arm64-installer.exe',
	],
});
