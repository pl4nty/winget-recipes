export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prodbyEDDY',
		repo: 'vcam',
	},
	urls: [
		'https://github.com/prodbyEDDY/vcam/releases/download/v{version}/VCam-Setup-{version}-x64.exe',
	],
});
