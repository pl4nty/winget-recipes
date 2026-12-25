export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TotalCare-Orlando',
		repo: 'TCALT',
	},
	urls: [
		'https://github.com/TotalCare-Orlando/TCALT/releases/download/v{version}/TCALT.Windows.Setup.v{version}.exe',
	],
});
