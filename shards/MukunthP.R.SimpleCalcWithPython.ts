export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mukunthpr',
		repo: 'GUI-calculator',
	},
	urls: [
		'https://github.com/mukunthpr/GUI-calculator/releases/download/v{version}/SimpleCalcSetup.exe',
	],
});
