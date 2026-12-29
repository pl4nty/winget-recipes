export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siakhooi',
		repo: 'cooonfig',
	},
	urls: [
		'https://github.com/siakhooi/cooonfig/releases/download/v{version}/cooonfig_{version}_Windows_x86_64.zip',
		'https://github.com/siakhooi/cooonfig/releases/download/v{version}/cooonfig_{version}_Windows_arm64.zip',
	],
});
