export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tagecode',
		repo: 'chm-assistant',
	},
	urls: [
		'https://github.com/tagecode/chm-assistant/releases/download/v{version}/CHM-Assistant-v{version}-win-x64.exe',
	],
});
