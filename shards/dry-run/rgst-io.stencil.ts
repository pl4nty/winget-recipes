export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.rgst.io/api/v1/repos/rgst-io/stencil/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://git.rgst.io/rgst-io/stencil/releases/download/v{version}/stencil_{version}_windows_386.zip',
		'https://git.rgst.io/rgst-io/stencil/releases/download/v{version}/stencil_{version}_windows_arm64.zip',
		'https://git.rgst.io/rgst-io/stencil/releases/download/v{version}/stencil_{version}_windows_amd64.zip',
	],
});
