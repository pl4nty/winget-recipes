export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'karlkauc',
		repo: 'FreeXmlToolkit',
	},
	urls: [
		'https://github.com/karlkauc/FreeXmlToolkit/releases/download/v{version}/FreeXmlToolkit-x64-{version}.msi',
	],
});
