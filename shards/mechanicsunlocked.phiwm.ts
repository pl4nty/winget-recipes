export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mechanicsunlocked',
		repo: 'phiwm',
	},
	urls: [
		'https://github.com/mechanicsunlocked/phiwm/releases/download/v{version}/phiwm-{version}-x64.zip',
	],
});
