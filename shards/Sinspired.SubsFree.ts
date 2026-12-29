export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sinspired',
		repo: 'subs-free',
	},
	urls: [
		'https://github.com/sinspired/subs-free/releases/download/v{version}/subs-free_windows_x64_setup.exe',
	],
});
