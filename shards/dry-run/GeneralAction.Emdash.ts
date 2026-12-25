export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'generalaction',
		repo: 'emdash',
	},
	urls: [
		'https://github.com/generalaction/emdash/releases/download/v{version}/emdash-x64.exe',
		'https://github.com/generalaction/emdash/releases/download/v{version}/emdash-x64.msi',
	],
});
