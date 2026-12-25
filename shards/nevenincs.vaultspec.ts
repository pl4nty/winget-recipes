export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nevenincs',
		repo: 'vaultspec-dashboard',
	},
	urls: [
		'https://github.com/nevenincs/vaultspec-dashboard/releases/download/v{version}/vaultspec-cli-x86_64-pc-windows-msvc.zip',
	],
});
