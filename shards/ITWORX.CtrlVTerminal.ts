export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'it-worx-nl',
		repo: 'ctrl-v-terminal-releases',
	},
	urls: [
		'https://github.com/it-worx-nl/ctrl-v-terminal-releases/releases/download/{github.rawTag}/Ctrl-V-Terminal-Setup-{version}.exe',
	],
});
