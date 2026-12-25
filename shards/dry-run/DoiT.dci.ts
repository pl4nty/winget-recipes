export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'doitintl',
		repo: 'dci-cli',
	},
	urls: [
		'https://github.com/doitintl/dci-cli/releases/download/v{version}/dci_{version}_windows_amd64.zip',
	],
});
