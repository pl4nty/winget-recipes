export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://assets.ing.com/asset/c41fbd9b-6ab8-453c-b738-c80f148d9305/Telelink6-Release.zip',
			nestedInstallerMatches: ['Telelink6.msi'],
		},
	],
});
