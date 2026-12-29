function serviceFabric(regex: RegExp, file: string, extension: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/azure/service-fabric/service-fabric-get-started',
			regex,
		},
		urls: [
			`https://download.microsoft.com/download/b/8/a/b8a2fb98-0ec1-41e5-be98-9d8b5abf7856/${file}.{version}.${extension}`,
		],
	});
}

export default {
	'Microsoft.ServiceFabricRuntime': serviceFabric(
		/MicrosoftServiceFabric\.(\d+(?:\.\d+)+)\.exe/i,
		'MicrosoftServiceFabric',
		'exe',
	),
	'Microsoft.ServiceFabricSDK': serviceFabric(
		/MicrosoftServiceFabricSDK\.(\d+(?:\.\d+)+)\.msi/i,
		'MicrosoftServiceFabricSDK',
		'msi',
	),
};
