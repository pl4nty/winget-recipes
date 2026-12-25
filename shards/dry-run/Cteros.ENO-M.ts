export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cteros',
		repo: 'eno-m-desktop',
	},
	urls: [
		'https://github.com/Cteros/eno-m-desktop/releases/download/v{version}/ENO-M-Windows-{version}-Setup.exe',
	],
});
