export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sabnzbd',
		repo: 'sabnzbd',
	},
	urls: [
		'https://github.com/sabnzbd/sabnzbd/releases/download/{version}/SABnzbd-{version}-win-setup.exe',
		'https://github.com/sabnzbd/sabnzbd/releases/download/{version}/SABnzbd-{version}-win64-bin.zip',
		'https://github.com/sabnzbd/sabnzbd/releases/download/{version}/SABnzbd-{version}-win-arm64-bin.zip',
	],
});
