export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://learn.microsoft.com/azure/service-fabric/service-fabric-get-started',
		regex: /MicrosoftServiceFabric\.(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.microsoft.com/download/b/8/a/b8a2fb98-0ec1-41e5-be98-9d8b5abf7856/MicrosoftServiceFabric.{version}.exe',
	],
});
