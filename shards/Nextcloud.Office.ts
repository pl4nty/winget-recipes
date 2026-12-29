export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nextcloud-releases',
		repo: 'Office-DesktopEditors',
	},
	urls: [
		'https://github.com/nextcloud-releases/Office-DesktopEditors/releases/download/v{version}/Nextcloud-Office-DesktopEditors-{version}-0-windows-x64.exe',
		'https://github.com/nextcloud-releases/Office-DesktopEditors/releases/download/v{version}/Nextcloud-Office-DesktopEditors-{version}-0-windows-arm64.exe',
	],
});
