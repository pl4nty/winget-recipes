export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haliskilic',
		repo: 'ser2netweb',
	},
	urls: [
		'https://github.com/haliskilic/ser2netweb/releases/download/v{version}/ser2netweb-windows-x64.exe',
	],
});
