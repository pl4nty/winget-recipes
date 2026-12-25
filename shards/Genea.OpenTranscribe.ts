export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://download.genea.ca/opentranscribe/latest.json',
	},
	urls: [
		{
			url: 'https://download.genea.ca/opentranscribe/OpenTranscribe_{version}_x64-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.genea.ca/opentranscribe/OpenTranscribe_{version}_arm64-setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
