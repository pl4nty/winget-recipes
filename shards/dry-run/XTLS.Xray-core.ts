export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XTLS',
		repo: 'Xray-core',
	},
	urls: [
		'https://github.com/XTLS/Xray-core/releases/download/v{version}/Xray-windows-32.zip',
		'https://github.com/XTLS/Xray-core/releases/download/v{version}/Xray-windows-64.zip',
		'https://github.com/XTLS/Xray-core/releases/download/v{version}/Xray-windows-arm64-v8a.zip',
	],
});
