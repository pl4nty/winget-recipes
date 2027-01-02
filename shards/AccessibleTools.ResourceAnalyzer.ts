export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AccessibleTools',
		repo: 'Resource-Analyzer-for-Windows',
	},
	urls: [
		'https://github.com/AccessibleTools/Resource-Analyzer-for-Windows/releases/download/v{version}/ResourceAnalyzer_Setup_v{version}.exe',
	],
});
