export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adaptive-ml',
		repo: 'adpt',
	},
	urls: [
		'https://github.com/adaptive-ml/adpt/releases/download/v{version}/adpt-windows-x86_64.exe',
	],
});
