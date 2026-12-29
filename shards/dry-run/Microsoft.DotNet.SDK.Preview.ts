export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/8322dcbb-10ef-4553-9cf5-3c9234dfc2c4/3331d091-ae2a-469e-a7ef-6919dcca93b1/dotnet-sdk-11.0.100-rc.3.26522.148-win-arm64.exe',
		'https://download.microsoft.com/download/8322dcbb-10ef-4553-9cf5-3c9234dfc2c4/723ae7ac-c10e-49a8-8cab-32d6f670eea1/dotnet-sdk-11.0.100-rc.3.26522.148-win-x64.exe',
		'https://download.microsoft.com/download/8322dcbb-10ef-4553-9cf5-3c9234dfc2c4/796c375c-278f-4566-8603-15d008696154/dotnet-sdk-11.0.100-rc.3.26522.148-win-x86.exe',
	],
});
