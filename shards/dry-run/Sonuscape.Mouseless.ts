export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cymian',
		repo: 'mouseless',
	},
	urls: [
		'https://github.com/cymian/mouseless/releases/download/v{version}/mouseless-installer_v{version}.exe',
		'https://github.com/cymian/mouseless/releases/download/v{version}/mouseless-portable_v{version}.zip',
	],
});
