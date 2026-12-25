export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janode',
		repo: 'tiny-clips-win',
	},
	urls: [
		'https://github.com/janode/tiny-clips-win/releases/download/v{version}/TinyClips-x64.zip',
		'https://github.com/janode/tiny-clips-win/releases/download/v{version}/TinyClips-arm64.zip',
	],
});
