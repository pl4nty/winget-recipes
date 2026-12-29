export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nurkamol',
		repo: 'seo-audit',
	},
	urls: [
		'https://github.com/nurkamol/seo-audit/releases/download/v{version}/SEO.Audit_{version}_x64-setup.exe',
	],
});
