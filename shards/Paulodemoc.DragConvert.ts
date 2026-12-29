export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Paulodemoc',
		repo: 'DragConvert',
	},
	urls: [
		'https://github.com/Paulodemoc/DragConvert/releases/download/v{version}/DragConvert-{version}-win-x64.zip',
	],
});
