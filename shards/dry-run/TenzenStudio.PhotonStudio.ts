export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tenzen.studio/api/v1/photon/releases/latest',
		path: 'version',
	},
	urls: [
		'https://downloads.tenzen.studio/photon/stable/win32/{version}/Photon-Studio-{version}-win-x64.exe',
		'https://downloads.tenzen.studio/photon/stable/win32/{version}/Photon-Studio-{version}-win-arm64.exe',
	],
});
