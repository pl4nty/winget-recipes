export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Iobend',
		repo: 'iobend',
	},
	urls: [
		'https://github.com/Iobend/iobend/releases/download/v{version}/IOBend-v{version}-win-x64.msi',
	],
});
