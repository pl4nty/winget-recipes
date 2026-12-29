export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/bb574bfc-f4ba-4a55-8dfe-942547057464/38c157c0-7c01-43d4-8f5c-f5cf663c07fe/dotnet-runtime-11.0.0-rc.3.26522.148-win-arm64.exe',
		'https://download.microsoft.com/download/bb574bfc-f4ba-4a55-8dfe-942547057464/23cbe02a-52d5-4ac8-8c9f-10ce431be4f0/dotnet-runtime-11.0.0-rc.3.26522.148-win-x64.exe',
		'https://download.microsoft.com/download/bb574bfc-f4ba-4a55-8dfe-942547057464/783cf69f-b7bd-486e-a73e-4f0fd9cdee94/dotnet-runtime-11.0.0-rc.3.26522.148-win-x86.exe',
	],
});
