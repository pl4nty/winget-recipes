export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl-voice.croppick.com/latest.json',
		path: 'version',
	},
	urls: [
		{
			url: 'https://dl-voice.croppick.com/v{version}/CroppickVoice-windows-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
