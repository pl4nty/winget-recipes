export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api-meb.ipevo.com/appUpdate/VocalAssistantWindows.json',
		path: 'version',
	},
	urls: ['https://ipevo-software.s3.us-east-1.amazonaws.com/Vurbo/Windows/Vurbo.ai_{version}.msi'],
});
