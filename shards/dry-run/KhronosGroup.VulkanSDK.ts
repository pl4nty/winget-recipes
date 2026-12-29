export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vulkan.lunarg.com/sdk/files.json',
		regex: /vulkansdk-windows-X64-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://sdk.lunarg.com/sdk/download/{version}/windows/vulkansdk-windows-X64-{version}.exe',
		'https://sdk.lunarg.com/sdk/download/{version}/warm/vulkansdk-windows-ARM64-{version}.exe',
	],
});
