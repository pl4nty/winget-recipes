export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/e625be74-0ec4-4032-9c6e-93c68bffea9b/cd885c21-84e5-49ee-8f97-02a55a64a285/dotnet-runtime-10.0.14-win-arm64.exe',
		'https://download.microsoft.com/download/e625be74-0ec4-4032-9c6e-93c68bffea9b/60fc0bdd-82d5-423c-b6bb-91de076b0290/dotnet-runtime-10.0.14-win-x64.exe',
		'https://download.microsoft.com/download/e625be74-0ec4-4032-9c6e-93c68bffea9b/1213158d-ba84-4229-ad21-b2b11b179511/dotnet-runtime-10.0.14-win-x86.exe',
	],
});
