export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rime',
		repo: 'weasel',
	},
	urls: [
		'https://github.com/rime/weasel/releases/download/{version}/weasel-{version}.0-installer.exe',
	],
});
