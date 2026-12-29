export default {
	'WXRIW.Lyricify': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'WXRIW',
			repo: 'Lyricify-App',
		},
		urls: [
			'https://github.com/WXRIW/Lyricify-App/releases/download/v{version}/Lyricify.Setup.Ver.{version}.261020-release.x86.exe',
			'https://github.com/WXRIW/Lyricify-App/releases/download/v{version}/Lyricify.Setup.Ver.{version}.261020-release.x64.exe',
			'https://github.com/WXRIW/Lyricify-App/releases/download/v{version}/Lyricify.Setup.Ver.{version}.261020-release.Arm64.exe',
		],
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
