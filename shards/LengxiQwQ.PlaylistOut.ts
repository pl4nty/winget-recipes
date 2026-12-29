export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LengxiQwQ',
		repo: 'playlistout',
	},
	urls: [
		'https://github.com/LengxiQwQ/playlistout/releases/download/v{version}/PlaylistOut-CLI-v{version}-windows-x64.exe',
	],
});
