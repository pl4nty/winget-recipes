export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ENIAC-Tech',
		repo: 'FlexDesigner',
	},
	urls: [
		'https://github.com/ENIAC-Tech/FlexDesigner/releases/download/{version}/flex-designer-{version}-setup.exe',
	],
});
