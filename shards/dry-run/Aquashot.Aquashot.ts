export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aquaspaces',
		repo: 'aquashot',
	},
	urls: [
		'https://github.com/Aquaspaces/aquashot/releases/download/v{version}/Aquashot-{version}-Setup.exe',
	],
});
