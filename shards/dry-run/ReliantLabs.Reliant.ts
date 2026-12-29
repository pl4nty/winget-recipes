export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.reliantlabs.io/latest.yml',
	},
	urls: [
		'https://downloads.reliantlabs.io/Reliant-{version}-win-x64.exe',
		'https://downloads.reliantlabs.io/Reliant-{version}-win-arm64.exe',
	],
});
