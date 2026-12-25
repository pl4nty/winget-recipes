export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AntiMicro',
		repo: 'antimicro',
	},
	version: '{github.rawTag|-final|.0}',
	urls: [
		'https://github.com/AntiMicro/antimicro/releases/download/{github.rawTag}/antimicro-{github.rawTag|-final|}-win64.msi',
	],
});
