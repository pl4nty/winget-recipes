export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prsyahmi',
		repo: 'wic_heic',
	},
	urls: [
		'https://github.com/prsyahmi/wic_heic/releases/download/v{version}/wicheic_v{version}-x86.msi',
		'https://github.com/prsyahmi/wic_heic/releases/download/v{version}/wicheic_v{version}-x64.msi',
	],
});
