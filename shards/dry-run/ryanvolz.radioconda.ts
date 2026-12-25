export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'radioconda',
		repo: 'radioconda-installer',
	},
	urls: [
		'https://github.com/radioconda/radioconda-installer/releases/download/{version}/radioconda-{version}-Windows-x86_64.exe',
	],
});
