function japplis(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.japplis.com/${page}/version.txt`,
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [`https://www.japplis.com/${page}/versions/${file}-{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.japplis.com/${page}/changes.txt`,
		},
	});
}

function japplisPageMatch(product: string, edition: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.japplis.com/${product}/${edition}/version.txt`,
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [`https://www.japplis.com/${product}/${edition}/versions/${file}-{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.japplis.com/${product}/${edition}/changes.txt`,
		},
	});
}

function japplisPageMatch2(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.japplis.com/${page}/version.txt`,
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [`https://www.japplis.com/${page}/versions/${file}-{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.japplis.com/${page}/changes.txt`,
		},
	});
}

function japplisPageMatch3(site: string, page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.${site}.com/${page}/version.txt`,
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			`https://www.${site}.com/${page}/versions/${file}-{version}.exe`,
			`https://www.${site}.com/${page}/versions/${file}-{version}.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.${site}.com/${page}/changes.txt`,
		},
	});
}

function japplisPageMatch4(product: string, edition: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.japplis.com/${product}/${edition}/version.txt`,
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [`https://www.japplis.com/${product}/${edition}/versions/${file}-{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.japplis.com/${product}/${edition}/changes.txt`,
		},
	});
}

export default {
	'Japplis.AntCommander.Personal': japplisPageMatch3('antcommander', 'personal', 'AntCommander'),
	'Japplis.AntCommander.Pro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.antcommander.com/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.antcommander.com/versions/AntCommanderPro-{version}.exe',
			'https://www.antcommander.com/versions/AntCommanderPro-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.antcommander.com/changes.txt',
		},
	}),
	'Japplis.AppletRunnerPro': japplisPageMatch('applet-runner', 'pro', 'AppletRunnerPro'),
	'Japplis.ClipboardHistory': japplis('clipboard-history', 'ClipboardHistory'),
	'Japplis.ClipboardHistory.Pro': japplisPageMatch(
		'clipboard-history',
		'pro',
		'ClipboardHistoryPro',
	),
	'Japplis.ControlDashboard': japplis('control-dashboard', 'ControlDashboard'),
	'Japplis.ControlDashboard.Pro': japplisPageMatch(
		'control-dashboard',
		'pro',
		'ControlDashboardPro',
	),
	'Japplis.Decoration': japplisPageMatch2('decoration', 'Decoration'),
	'Japplis.DesktopWatchmaker': japplis('desktop-watchmaker', 'DesktopWatchmaker'),
	'Japplis.DesktopWatchmaker.Widget': japplisPageMatch(
		'desktop-watchmaker',
		'widget',
		'DesktopWatchmakerWidget',
	),
	'Japplis.Dictaphone': japplisPageMatch2('dictaphone', 'Dictaphone'),
	'Japplis.DirectoryCrop': japplis('directory-crop', 'DirectoryCrop'),
	'Japplis.Discotheek': japplisPageMatch2('discotheek', 'Discotheek'),
	'Japplis.Pastel': japplisPageMatch4('decoration', 'pastel', 'Pastel'),
	'Japplis.PosterFont': japplis('poster-font', 'PosterFont'),
	'Japplis.PosterFont.Light': japplisPageMatch('poster-font', 'light', 'PosterFontLight'),
	'Japplis.ScreenHighlighter': japplis('screen-highlighter', 'ScreenHighlighter'),
	'Japplis.ScreenHighlighter.Pro': japplisPageMatch(
		'screen-highlighter',
		'pro',
		'ScreenHighlighterPro',
	),
	'Japplis.ScreenshotCrop': japplis('screenshot-crop', 'ScreenshotCrop'),
	'Japplis.SheetStats': japplis('sheet-stats', 'SheetStats'),
	'Japplis.SheetViewer': japplis('sheet-viewer', 'SheetViewer'),
	'Japplis.Toolbox': japplisPageMatch3('japplis', 'toolbox', 'Toolbox'),
	'Japplis.Toolbox.Pro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/toolbox/pro/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.japplis.com/toolbox/pro/versions/ToolboxPro-{version}.exe',
			'https://www.japplis.com/toolbox/pro/versions/ToolboxPro-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/toolbox/pro/changes.txt',
		},
	}),
	'Japplis.Treecell': japplisPageMatch2('treecell', 'Treecell'),
	'Japplis.Watch': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/watch/version.txt',
			regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
		},
		urls: [
			'https://www.japplis.com/watch/versions/Watch-{version}.exe',
			'https://www.japplis.com/watch/versions/Watch-{version}.exe',
			'https://www.japplis.com/watch/Watch.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/watch/changes.txt',
		},
	}),
	'Japplis.Watch.Pro': japplisPageMatch4('watch', 'pro', 'WatchPro'),
	'Japplis.WebsiteOptimizer': japplis('website-optimizer', 'WebsiteOptimizer'),
};
