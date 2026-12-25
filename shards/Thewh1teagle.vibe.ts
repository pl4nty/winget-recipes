export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thewh1teagle',
		repo: 'vibe',
	},
	urls: [
		'https://github.com/thewh1teagle/vibe/releases/download/v{version}/vibe_{version}_x64-setup.exe',
	],
});
