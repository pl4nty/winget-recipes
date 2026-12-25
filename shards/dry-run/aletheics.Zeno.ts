export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aletheics',
		repo: 'zeno',
	},
	urls: [
		'https://github.com/aletheics/zeno/releases/download/v{version}/Zeno-{version}-win-x64.exe',
	],
});
