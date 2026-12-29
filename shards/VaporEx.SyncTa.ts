export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vapor-ex',
		repo: 'SyncTa',
	},
	urls: [
		'https://github.com/Vapor-ex/SyncTa/releases/download/v{version}/SyncTa-v{version}-windows-x64.zip',
	],
});
