export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ssnangua',
		repo: 'ColorTxt',
	},
	urls: [
		'https://github.com/ssnangua/ColorTxt/releases/download/v{version}/colortxt-{version}-Setup.exe',
	],
});
