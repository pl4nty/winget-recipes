export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coolcoala',
		repo: 'koala-clash',
	},
	urls: [
		'https://github.com/coolcoala/koala-clash/releases/download/{version}/Koala.Clash_x64-setup.exe',
		'https://github.com/coolcoala/koala-clash/releases/download/{version}/Koala.Clash_arm64-setup.exe',
	],
});
