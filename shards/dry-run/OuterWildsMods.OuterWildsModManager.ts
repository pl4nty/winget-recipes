export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ow-mods',
		repo: 'ow-mod-man',
		tagRegex: /^gui_v/,
	},
	urls: [
		'https://github.com/ow-mods/ow-mod-man/releases/download/{github.rawTag}/Outer.Wilds.Mod.Manager_{version}_x64_en-US.msi',
	],
});
