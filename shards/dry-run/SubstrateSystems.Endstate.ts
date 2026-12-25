export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'substrate-systems',
		repo: 'endstate-gui',
		tagRegex: /^gui-v/,
	},
	urls: [
		'https://github.com/substrate-systems/endstate-gui/releases/download/{github.rawTag}/Endstate_{version}_x64_en-US.msi',
	],
});
