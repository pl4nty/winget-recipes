export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nosoogja',
		repo: 'reg-macros',
	},
	urls: ['https://github.com/nosoogja/reg-macros/releases/download/v{version}/reg-macros.exe'],
});
