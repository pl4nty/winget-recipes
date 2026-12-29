export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hans45',
		repo: 'HelmBoy_Public',
	},
	urls: [
		'https://github.com/Hans45/HelmBoy_Public/releases/download/v{version}/helmBoy-setup-{version}.exe',
	],
});
