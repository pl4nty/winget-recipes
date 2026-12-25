export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenGMK',
		repo: 'GM8Decompiler',
	},
	urls: [
		'https://github.com/OpenGMK/GM8Decompiler/releases/download/v{version}/gm8decompiler-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/OpenGMK/GM8Decompiler/releases/download/v{version}/gm8decompiler-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
