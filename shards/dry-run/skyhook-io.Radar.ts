export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skyhook-io',
		repo: 'radar',
	},
	urls: [
		'https://github.com/skyhook-io/radar/releases/download/v{version}/radar-desktop_v{version}_windows_amd64.zip',
	],
});
