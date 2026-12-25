export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'execode-organization',
		repo: 'exe-quote-releases',
	},
	urls: [
		'https://github.com/execode-organization/exe-quote-releases/releases/download/v{version}/exeQuote_{version}_x64-setup.exe',
	],
});
