export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Soundux',
		repo: 'Soundux',
	},
	urls: [
		'https://github.com/Soundux/Soundux/releases/download/{version}/soundux-{version}-windows-portable.exe',
	],
});
