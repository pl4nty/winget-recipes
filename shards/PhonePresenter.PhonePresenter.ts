export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PhonePresenter',
		repo: 'PhonePresenter',
	},
	urls: [
		'https://github.com/PhonePresenter/PhonePresenter/releases/download/{github.rawTag}/PhonePresenter.Setup.{version}.exe',
	],
});
