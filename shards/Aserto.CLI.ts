export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aserto-dev',
		repo: 'aserto',
	},
	urls: [
		'https://github.com/aserto-dev/aserto/releases/download/{github.rawTag}/aserto_windows_x86_64.zip',
	],
});
