export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Elospeed',
		repo: 'StemMaker',
	},
	urls: [
		'https://github.com/Elospeed/StemMaker/releases/download/v{version}/StemMaker-{version}-Setup.exe',
	],
});
