export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.testmace.com/latest.yml',
	},
	urls: [
		{
			url: 'https://download.testmace.com/TestMace%20Setup%20{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
