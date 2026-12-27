export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WXRIW',
		repo: 'Lyricify-App',
		method: 'api-list',
		tagRegex: /^lite-v(?=\d)/,
		perPage: 100,
		assetRegex:
			/^(?:Lyricify\.Lite\.Setup\.Ver\.[\w.+-]+\.[\w.+-]+-release\.x86\.exe|Lyricify\.Lite\.Setup\.Ver\.[\w.+-]+\.[\w.+-]+-release\.x64\.exe|Lyricify\.Lite\.Setup\.Ver\.[\w.+-]+\.[\w.+-]+-release\.Arm64\.exe)$/i,
	},
});
