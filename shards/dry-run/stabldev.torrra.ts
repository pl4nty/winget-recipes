export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stabldev',
		repo: 'torrra',
	},
	urls: [
		'https://github.com/stabldev/torrra/releases/download/v{version}/torrra_v{version}_windows_x86_64.exe',
	],
});
