export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DebaA17',
		repo: 'CVE-scanner-cli',
	},
	urls: [
		'https://github.com/DebaA17/CVE-scanner-cli/releases/download/v{version}/cvecli-{version}-windows.zip',
	],
});
