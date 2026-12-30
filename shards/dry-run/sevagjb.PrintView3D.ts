export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sevagjb',
		repo: 'PrintView3D',
	},
	urls: [
		'https://github.com/sevagjb/PrintView3D/releases/download/v{version}/PrintView3D-Setup.exe',
	],
});
