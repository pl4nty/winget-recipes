export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TBLgGamin',
		repo: 'piikey',
	},
	urls: [
		'https://github.com/TBLgGamin/piikey/releases/download/v{version}/piikey-{version}-setup-x64.exe',
	],
});
