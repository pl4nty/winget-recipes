export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nvisionative',
		repo: 'nvQuickSite',
	},
	urls: [
		'https://github.com/nvisionative/nvQuickSite/releases/download/v{version}/nvQuickSite_v{version}.0_Installer.msi',
	],
});
