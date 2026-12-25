export default defineShard({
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
});
