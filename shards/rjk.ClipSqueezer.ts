export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rjk',
		repo: 'clip-squeezer',
	},
	urls: [
		'https://github.com/rjk/clip-squeezer/releases/download/v{version}/ClipSqueezer_{version}_x64_setup.exe',
	],
});
