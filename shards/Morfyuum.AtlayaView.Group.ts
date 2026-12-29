function atlayaView(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://atlaya.capecter.com/atlayaview/en/updates.html',
			regex: new RegExp(
				String.raw`atlayaview\/(?<version>\d+(?:\.\d+)+)\/AtlayaView-Setup-\d+(?:\.\d+)+-${name}\.exe`,
				'i',
			),
		},
		urls: [
			`https://atlaya.capecter.com/downloads/atlayaview/{version}/AtlayaView-Setup-{version}-${name}.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://atlaya.capecter.com/atlayaview/en/updates.html',
		},
	});
}

export default {
	'Morfyuum.AtlayaView': atlayaView('full'),
	'Morfyuum.AtlayaView.FxDependent': atlayaView('fx'),
};
