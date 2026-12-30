export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '66HEX',
		repo: 'frame',
	},
	urls: [
		'https://github.com/66HEX/frame/releases/download/{version}/Frame-x86_64.exe',
	],
});
