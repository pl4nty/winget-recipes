export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quietseek',
		repo: 'markgo',
	},
	urls: [
		'https://github.com/quietseek/markgo/releases/download/v{version}/MarkGo-{version}-win-x64-setup.exe',
	],
});
