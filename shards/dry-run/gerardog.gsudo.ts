export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gerardog',
		repo: 'gsudo',
	},
	urls: [
		'https://github.com/gerardog/gsudo/releases/download/v{version}/gsudo.setup.x86.msi',
		'https://github.com/gerardog/gsudo/releases/download/v{version}/gsudo.setup.x64.msi',
		'https://github.com/gerardog/gsudo/releases/download/v{version}/gsudo.setup.arm64.msi',
		'https://github.com/gerardog/gsudo/releases/download/v{version}/gsudo.portable.zip',
	],
});
