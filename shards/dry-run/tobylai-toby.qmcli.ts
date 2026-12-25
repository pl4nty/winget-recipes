export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tobylaifun',
		repo: 'QMCLI',
	},
	urls: [
		'https://github.com/tobylaifun/QMCLI/releases/download/v{version}/qmcli-windows-x64-v{version}.zip',
	],
});
