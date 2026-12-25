export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arviceblot',
		repo: 'eso-addons',
	},
	urls: [
		'https://github.com/arviceblot/eso-addons/releases/download/v{version}/eso-addon-manager-x86_64-pc-windows-msvc.exe',
	],
});
