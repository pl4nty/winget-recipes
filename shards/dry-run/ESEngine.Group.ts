export default {
	'ESEngine.ReasonixCLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'esengine',
			repo: 'DeepSeek-Reasonix',
			method: 'api-sort',
			perPage: 100,
			tagRegex: /^v?(?=\d)/,
			assetRegex: /^(?:reasonix-windows-amd64\.zip|reasonix-windows-arm64\.zip)$/i,
		},
	}),
	'ESEngine.ReasonixDesktop': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'esengine',
			repo: 'DeepSeek-Reasonix',
			method: 'api-list',
			tagRegex: /^desktop-v(?=\d)/,
			perPage: 100,
		},
		urls: [
			'https://github.com/esengine/DeepSeek-Reasonix/releases/download/{github.rawTag}/Reasonix-windows-amd64-installer.exe',
		],
	}),
};
