export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Solessfir',
		repo: 'lazyp4',
	},
	urls: [
		'https://github.com/Solessfir/lazyp4/releases/download/v{version}/lazyp4_windows_x86_64.zip',
	],
});
