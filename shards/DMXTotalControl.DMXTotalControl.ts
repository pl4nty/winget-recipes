export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joseramos1999',
		repo: 'DMXTotalControl',
	},
	urls: [
		'https://github.com/joseramos1999/DMXTotalControl/releases/download/v{version}/DMXTotalControl-Setup-{version}.exe',
	],
});
