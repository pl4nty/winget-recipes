export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chaosprint',
		repo: 'asak',
	},
	urls: [
		'https://github.com/chaosprint/asak/releases/download/v{version}/asak-x86_64-pc-windows-msvc.zip',
	],
});
