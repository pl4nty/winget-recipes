export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itsnateai',
		repo: 'MousewithoutBordersToggle',
	},
	urls: [
		'https://github.com/itsnateai/MousewithoutBordersToggle/releases/download/v{version}/MWBToggle.exe',
	],
});
