export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FrankBijnen',
		repo: 'ExifToolGui',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/FrankBijnen/ExifToolGui/releases/download/{github.rawTag}/ExifToolGUI.exe',
		'https://github.com/FrankBijnen/ExifToolGui/releases/download/{github.rawTag}/ExifToolGUI_X64.exe',
	],
});
