export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arylmera',
		repo: 'Token-Dashboard',
	},
	urls: [
		'https://github.com/Arylmera/Token-Dashboard/releases/download/v{version}/Token.Dashboard_{version}_x64_en-US.msi',
	],
});
