export default {
	'WXRIW.Lyricify': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'WXRIW',
			repo: 'Lyricify-App',
			method: 'api-latest',
			assetRegex: /^Lyricify\.Setup\.Ver\.[\d.]+-release\.(?:x86|x64|Arm64)\.exe$/i,
		},
	}),
	'WXRIW.Lyricify.Lite': defineShard({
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
	}),
};
