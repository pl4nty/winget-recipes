export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZakKemble',
		repo: 'avr-gcc-build',
		tagRegex: /-\d+$/,
	},
	urls: [
		'https://github.com/ZakKemble/avr-gcc-build/releases/download/{github.rawTag}/avr-gcc-{version}-x64-windows.zip',
		'https://github.com/ZakKemble/avr-gcc-build/releases/download/{github.rawTag}/avr-gcc-{version}-x86-windows.zip',
	],
});
