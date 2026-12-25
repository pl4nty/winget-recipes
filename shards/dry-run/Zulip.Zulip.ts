export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zulip',
		repo: 'zulip-desktop',
	},
	urls: [
		'https://github.com/zulip/zulip-desktop/releases/download/v{version}/Zulip-{version}-x64.msi',
		'https://github.com/zulip/zulip-desktop/releases/download/v{version}/Zulip-Web-Setup-{version}.exe',
	],
});
