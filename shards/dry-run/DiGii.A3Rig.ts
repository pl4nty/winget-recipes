export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AtrixZockt',
		repo: 'DiGii-A3Rig',
	},
	urls: [
		'https://github.com/AtrixZockt/DiGii-A3Rig/releases/download/v{version}/a3rig-windows-x64.zip',
	],
});
