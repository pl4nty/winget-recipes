export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GuiOttoni',
		repo: 'ottorice',
	},
	urls: [
		'https://github.com/GuiOttoni/ottorice/releases/download/{github.rawTag}/OttoRice-Setup-{version}.exe',
	],
});
