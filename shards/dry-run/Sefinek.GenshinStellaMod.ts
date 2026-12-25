export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Genshin-Stella-Mod',
		repo: 'Genshin-Impact-ReShade',
	},
	urls: [
		'https://github.com/Genshin-Stella-Mod/Genshin-Impact-ReShade/releases/download/v{version}/Stella-Mod-Setup_{version}.exe',
	],
});
