export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgment-dev',
		repo: 'LinkUnbound',
	},
	urls: [
		'https://github.com/rgment-dev/LinkUnbound/releases/download/v{version}/linkunbound-installer-{version}-windows-x86_64.exe',
	],
});
