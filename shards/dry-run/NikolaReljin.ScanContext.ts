export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nikolareljin',
		repo: 'scancontext',
	},
	urls: [
		'https://github.com/nikolareljin/scancontext/releases/download/{version}/ScanContext_{version}_x64-setup.exe',
	],
});
