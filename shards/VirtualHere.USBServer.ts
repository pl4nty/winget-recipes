export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.virtualhere.com/windows_server_software',
		regex: /version (\d+(?:\.\d+)+) Changes/i,
	},
	urls: [
		'https://www.virtualhere.com/sites/default/files/usbserver/vhusbdwinw64.exe',
		'https://www.virtualhere.com/sites/default/files/usbserver/vhusbdwinarmw64.exe',
	],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.virtualhere.com/node/958',
		regex: Anthelion.htmlRegex`<p>${version} \([^)]*\)<br>-+</p>\s*(<ul>[\s\S]*?</ul>)`,
		releaseNotesUrl: 'https://www.virtualhere.com/node/958#:~:text={version}',
		cleanup: false,
	}),
});
