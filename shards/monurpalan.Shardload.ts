export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'monurpalan',
		repo: 'Shardload-idm-alternative',
	},
	urls: [
		'https://github.com/monurpalan/Shardload-idm-alternative/releases/download/v{version}/Shardload_{version}_x64-setup.exe',
	],
});
