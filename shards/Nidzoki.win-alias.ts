export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nidzoki',
		repo: 'win-alias',
	},
	urls: ['https://github.com/Nidzoki/win-alias/releases/download/v{version}/win-alias.exe'],
});
