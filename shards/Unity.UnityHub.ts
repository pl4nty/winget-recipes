export default defineShard({
	strategy: 'electron-builder',
	version: '{version}.65535',
	electronBuilder: {
		url: 'https://public-cdn.cloud.unity3d.com/hub/prod/latest.yml',
	},
	urls: [
		'https://public-cdn.cloud.unity3d.com/hub/prod/{version}/UnityHubSetup-{version}-x64-msix-converter.exe',
		'https://public-cdn.cloud.unity3d.com/hub/prod/{version}/UnityHubSetup-{version}-arm64-msix-converter.exe',
		'https://public-cdn.cloud.unity3d.com/hub/prod/{version}/UnityHubSetup-{version}-x64.msix',
		'https://public-cdn.cloud.unity3d.com/hub/prod/{version}/UnityHubSetup-{version}-arm64.msix',
	],
});
