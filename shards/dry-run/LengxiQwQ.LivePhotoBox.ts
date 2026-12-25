export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LengxiQwQ',
		repo: 'live-photo-box',
	},
	urls: [
		'https://github.com/LengxiQwQ/live-photo-box/releases/download/v{version}/Live-Photo-Box-v{version}-x64-cli.zip',
	],
});
