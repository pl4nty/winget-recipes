function passMark(page: string, file: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.passmark.com/products/${page}`,
			regex: /[Vv](?<major>\d+\.\d+)(?:\.|[\s\S]{0,60}?[Bb]uild\s*)(?<build>\d+)/i,
		},
		version: '{captures.major}.{captures.build}',
		urls: [`https://www.passmark.com/downloads/${file}`],
		state: {
			source: 'response-header',
			url: `https://www.passmark.com/downloads/${file}`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.passmark.com/products/${notes}/`,
		},
		replace: true,
	});
}

export default {
	'PassMark.AppTimer': passMark('apptimer/', 'AppTimer.zip', 'apptimer'),
	'PassMark.MonitorTest': passMark('monitortest/', 'montest.exe', 'monitortest'),
	'PassMark.RAMMon': passMark('rammon/', 'rammon.exe', 'rammon'),
	'PassMark.Rebooter': passMark('rebooter/', 'rebooter.zip', 'rebooter'),
	'PassMark.Sleeper': passMark('sleeper/', 'sleeper.zip', 'sleeper'),
	'PassMark.WirelessMon': passMark(
		'wirelessmonitor/history.php',
		'wirelessmon.exe',
		'wirelessmonitor',
	),
};
