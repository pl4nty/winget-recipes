export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/e507291e-33f8-4a8f-90cf-2607c7892b78/3cb8bab8-efd3-4542-bd2a-e6952c25b20a/aspnetcore-runtime-8.0.33-win-arm64.exe',
		'https://download.microsoft.com/download/e507291e-33f8-4a8f-90cf-2607c7892b78/28c43468-1711-4fb0-a3ec-89e446ae9016/aspnetcore-runtime-8.0.33-win-x64.exe',
		'https://download.microsoft.com/download/e507291e-33f8-4a8f-90cf-2607c7892b78/b0a2c9ca-b99a-4c91-ae00-77311f9b9b16/aspnetcore-runtime-8.0.33-win-x86.exe',
	],
});
