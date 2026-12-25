export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pavelsimo',
		repo: 'ani',
	},
	urls: [
		'https://github.com/pavelsimo/ani/releases/download/v{version}/ani_windows_arm64.zip',
		'https://github.com/pavelsimo/ani/releases/download/v{version}/ani_windows_amd64.zip',
	],
});
