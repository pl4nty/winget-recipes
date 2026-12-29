export default defineShard({
	strategy: 'yaml',
	version: {
		source: 'product',
	},
	yaml: {
		url: 'https://public-cdn.cloud.unity3d.com/hub/prod/latest.yml',
		path: 'version',
	},
	urls: [
		'https://public-cdn.cloud.unity3d.com/hub/prod/4.0.4/UnityHubSetup-4.0.4-x64-msix-converter.exe',
		'https://public-cdn.cloud.unity3d.com/hub/prod/4.0.4/UnityHubSetup-4.0.4-arm64-msix-converter.exe',
		'https://public-cdn.cloud.unity3d.com/hub/prod/4.0.4/UnityHubSetup-4.0.4-x64.msix',
		'https://public-cdn.cloud.unity3d.com/hub/prod/4.0.4/UnityHubSetup-4.0.4-arm64.msix',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
