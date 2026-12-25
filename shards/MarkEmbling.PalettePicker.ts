export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.markembling.info/api/v1/repos/markembling/palette-picker/releases/latest',
		path: 'tag_name',
	},
	urls: [
		{
			url: 'https://git.markembling.info/markembling/palette-picker/releases/download/v{version}/PalettePicker-{version}-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://git.markembling.info/markembling/palette-picker/releases/download/v{version}/PalettePicker-{version}-Setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
