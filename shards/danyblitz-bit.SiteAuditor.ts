export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danyblitz-bit',
		repo: 'site-auditor',
	},
	urls: [
		'https://github.com/danyblitz-bit/site-auditor/releases/download/v{version}/site-auditor.exe',
	],
});
