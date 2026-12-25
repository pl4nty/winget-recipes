export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GermanCoding',
		repo: 'SyncTrayzor',
	},
	urls: [
		'https://github.com/GermanCoding/SyncTrayzor/releases/download/v{version}/SyncTrayzorSetup-x64.exe',
		'https://github.com/GermanCoding/SyncTrayzor/releases/download/v{version}/SyncTrayzorSetup-arm64.exe',
	],
});
