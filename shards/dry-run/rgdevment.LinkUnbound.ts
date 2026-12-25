export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgdevment',
		repo: 'LinkUnbound',
	},
	urls: [
		'https://github.com/rgdevment/LinkUnbound/releases/download/v{version}/linkunbound-installer-{version}-windows-x86_64.exe',
	],
});
