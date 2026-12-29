export default {
	'Microsoft.DirectX.ToolKit.MakeSpriteFont': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'microsoft',
			repo: 'DirectXTK',
		},
		urls: [
			'https://github.com/microsoft/DirectXTK/releases/download/{github.rawTag}/MakeSpriteFont.exe',
		],
		version: {
			source: 'product',
		},
	}),
	'Microsoft.DirectX.ToolKit.XWBTool': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'microsoft',
			repo: 'DirectXTK',
		},
		urls: [
			'https://github.com/microsoft/DirectXTK/releases/download/{github.rawTag}/XWBTool.exe',
			'https://github.com/microsoft/DirectXTK/releases/download/{github.rawTag}/XWBTool_arm64.exe',
		],
		version: {
			source: 'product',
		},
	}),
};
