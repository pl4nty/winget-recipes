export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/azdata-msi'],
		regex:
			/\/(?<dir>[0-9a-f]\/[0-9a-f]\/[0-9a-f]\/[0-9a-f-]+)\/azdata-cli-(?<version>\d+(?:\.\d+)+)\.msi$/i,
	},
	urls: [
		{
			url: 'https://download.microsoft.com/download/{captures.dir}/azdata-cli-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
