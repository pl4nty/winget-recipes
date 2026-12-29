export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'authzed',
		repo: 'spicedb',
	},
	urls: [
		'https://github.com/authzed/spicedb/releases/download/v{version}/spicedb_{version}_windows_amd64.zip',
	],
});
