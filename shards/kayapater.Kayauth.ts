export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kayapater',
		repo: 'kayauth',
	},
	urls: ['https://github.com/kayapater/kayauth/releases/download/{github.rawTag}/Kayauth.msi'],
});
