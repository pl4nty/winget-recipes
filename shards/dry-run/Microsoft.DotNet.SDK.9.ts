export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/dd7280ed-3c91-4e99-9300-a90152a43256/fc1a0fb2-a943-45ac-b065-9e1cc3c37acf/dotnet-sdk-9.0.320-win-x64.exe',
		'https://download.microsoft.com/download/dd7280ed-3c91-4e99-9300-a90152a43256/9f3f23a4-432c-4670-a3df-15e0a596aae1/dotnet-sdk-9.0.320-win-arm64.exe',
		'https://download.microsoft.com/download/dd7280ed-3c91-4e99-9300-a90152a43256/ad844ee2-43c5-4825-a31a-6f7ded7c1722/dotnet-sdk-9.0.320-win-x86.exe',
	],
});
