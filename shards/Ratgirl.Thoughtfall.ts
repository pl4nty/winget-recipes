export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rattus-ratgirl',
		repo: 'Thoughtfall',
	},
	urls: [
		'https://github.com/rattus-ratgirl/Thoughtfall/releases/download/v{version}/Thoughtfall-{version}-win-x64-setup.exe',
	],
});
