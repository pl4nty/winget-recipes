export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://s3.eu-central-1.wasabisys.com/astiga-dist/latest.yml',
		path: 'version',
	},
	urls: [
		{
			url: 'https://s3.eu-central-1.wasabisys.com/astiga-dist/astiga%20Web%20Setup%20{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
