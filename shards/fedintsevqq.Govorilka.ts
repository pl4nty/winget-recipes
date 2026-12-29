export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fedintsevqq',
		repo: 'govorilka',
	},
	urls: [
		'https://github.com/fedintsevqq/govorilka/releases/download/v{version}/Govorilka-{version}-windows-x64.exe',
	],
});
