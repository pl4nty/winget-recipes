function jsoftware(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.jsoftware.com/download/j9.4/install/',
			regex,
		},
		urls: [
			`https://www.jsoftware.com/download/j9.4/install/j{version}_win64${file}.exe`,
			`https://www.jsoftware.com/download/j9.4/install/j{version}_win64${file}.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://code.jsoftware.com/wiki/System/ReleaseNotes/J9.4',
		},
	});
}

function jsoftwareSortVersions(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.jsoftware.com/download/j9.5/install/',
			regex,
		},
		urls: [
			`https://www.jsoftware.com/download/j9.5/install/j{version}_win64${file}.exe`,
			`https://www.jsoftware.com/download/j9.5/install/j{version}_win64${file}.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://code.jsoftware.com/wiki/System/ReleaseNotes/J9.5',
		},
	});
}

export default {
	'Jsoftware.J.9.03': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.jsoftware.com/download/j903/install/',
			regex: /href="j(?<major>\d)(?<minor>\d\d)_win64\.exe"/i,
		},
		version: '{captures.major}.{captures.minor}',
		urls: [
			'https://www.jsoftware.com/download/j903/install/j{captures.major}{captures.minor}_win64.exe',
			'https://www.jsoftware.com/download/j903/install/j{captures.major}{captures.minor}_win64.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://code.jsoftware.com/wiki/System/ReleaseNotes/J903',
		},
	}),
	'Jsoftware.J.9.4': jsoftware(/href="\.\/j(9\.4\.\d+)_win64\.exe"/i, ''),
	'Jsoftware.J.9.4.slim': jsoftware(/href="\.\/j(9\.4\.\d+)_win64_slim\.exe"/i, '_slim'),
	'Jsoftware.J.9.5': jsoftwareSortVersions(/href="\.\/j(9\.5\.\d+)_win64\.exe"/i, ''),
	'Jsoftware.J.9.5.slim': jsoftwareSortVersions(
		/href="\.\/j(9\.5\.\d+)_win64_slim\.exe"/i,
		'_slim',
	),
	'Jsoftware.J.9.6.slim': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.jsoftware.com/download/j9.6/install/',
			regex: /href="\.\/j(9\.6\.\d+)_win64_slim\.exe"/i,
		},
		urls: [
			'https://www.jsoftware.com/download/j9.6/install/j{version}_win64_slim.exe',
			'https://www.jsoftware.com/download/j9.6/install/j{version}_win64_slim.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://code.jsoftware.com/wiki/System/ReleaseNotes/J9.6',
		},
	}),
};
