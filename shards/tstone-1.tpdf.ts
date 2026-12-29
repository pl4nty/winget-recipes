export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tstone-1',
		repo: 'tpdf',
	},
	urls: [
		'https://github.com/tstone-1/tpdf/releases/download/v{version}/tpdf_{version}_x64-setup.exe',
	],
});
