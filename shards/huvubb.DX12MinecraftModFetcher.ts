export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'DX12MinecraftMod',
		method: 'api-sort',
		tagRegex: /^windows-acquisition-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/huvubb/DX12MinecraftMod/releases/download/{github.rawTag}/dx12minecraftmod-acquisition-{version}-windows-x64.zip',
	],
});
