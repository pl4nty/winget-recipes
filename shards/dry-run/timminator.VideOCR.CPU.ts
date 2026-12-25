export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timminator',
		repo: 'VideOCR',
	},
	urls: [
		'https://github.com/timminator/VideOCR/releases/download/v{version}/VideOCR-CPU-v{version}-setup-x64.exe',
	],
});
