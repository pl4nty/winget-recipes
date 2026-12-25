export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/35133362/releases/permalink/latest',
		path: 'tag_name',
	},
	urls: [
		'https://gitlab.com/api/v4/projects/35133362/packages/generic/wsl-usb-gui/{version}/WSL-USB-{version}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/alelec/wsl-usb-gui/-/releases/v{version}',
	},
});
