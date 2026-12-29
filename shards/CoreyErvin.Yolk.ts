export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coreyervin',
		repo: 'yolk',
	},
	urls: [
		'https://github.com/coreyervin/yolk/releases/download/v{version}/Yolk-{version}-windows-x64.zip',
	],
});
