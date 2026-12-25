export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rtmskpos',
		repo: 'kpos-releases',
	},
	urls: [
		'https://github.com/rtmskpos/kpos-releases/releases/download/v{version}/KPOS-Setup-{version}.exe',
	],
});
