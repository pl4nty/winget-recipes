export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skulitom',
		repo: 'Anode',
	},
	urls: [
		'https://github.com/skulitom/Anode/releases/download/v{version}/anode-windows-x64.zip',
	],
});
