export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crystalidea',
		repo: 'uninstall-tool',
	},
	urls: [
		'https://github.com/crystalidea/uninstall-tool/releases/download/{github.rawTag}/uninstalltool_setup.exe',
	],
});
