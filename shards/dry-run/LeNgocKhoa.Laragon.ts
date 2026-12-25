export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leokhoa',
		repo: 'laragon',
	},
	urls: ['https://github.com/leokhoa/laragon/releases/download/{version}/laragon-wamp.exe'],
});
