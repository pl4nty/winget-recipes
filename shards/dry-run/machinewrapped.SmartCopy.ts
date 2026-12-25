export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'machinewrapped',
		repo: 'SmartCopy2026',
	},
	urls: [
		'https://github.com/machinewrapped/SmartCopy2026/releases/download/v{version}/SmartCopy-{version}-win-x64.zip',
	],
});
