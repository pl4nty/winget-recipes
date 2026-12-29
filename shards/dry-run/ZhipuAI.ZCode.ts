export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://zcode-ai.com/api/v2/releases/latest?target=windows&arch=x86_64',
		path: 'version',
	},
	urls: [
		'https://cdn-zcode.z.ai/zcode/electron/releases/{version}/windows-x64/ZCode-{version}-win-x64.exe',
		'https://cdn-zcode.z.ai/zcode/electron/releases/{version}/windows-arm64/ZCode-{version}-win-arm64.exe',
	],
});
