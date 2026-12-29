export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ukpratik',
		repo: 'kickfile',
	},
	urls: [
		'https://github.com/ukpratik/kickfile/releases/download/v{version}/kickFile-windows-x64-setup.exe',
	],
});
