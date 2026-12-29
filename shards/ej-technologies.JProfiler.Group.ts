function jProfiler(regex: RegExp) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.ej-technologies.com/jprofiler/changelog',
			regex,
		},
		urls: [
			'https://download.ej-technologies.com/jprofiler/jprofiler_agent_windows-x32_{version|.|_}.zip',
			'https://download.ej-technologies.com/jprofiler/jprofiler_agent_windows-x64_{version|.|_}.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{version}',
		},
	});
}

export default {
	'ej-technologies.JProfiler.13': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ej-technologies.com/download/jprofiler/version_13',
			regex: /jprofiler_windows-x64_(?<version>13_\d+_\d+)\.exe/i,
		},
		version: '{captures.version|_|.}',
		urls: [
			'https://download.ej-technologies.com/jprofiler/jprofiler_windows-x64_{captures.version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{captures.version|_|.}',
		},
	}),
	'ej-technologies.JProfiler.13.Agent': jProfiler(/id="(13\.\d+\.\d+)"/i),
	'ej-technologies.JProfiler.14': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.ej-technologies.com/jprofiler/changelog',
			regex: /id="(14\.\d+\.\d+)"/i,
		},
		urls: [
			'https://download.ej-technologies.com/jprofiler/jprofiler_windows-x64_{version|.|_}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{version}',
		},
	}),
	'ej-technologies.JProfiler.14.Agent': jProfiler(/id="(14\.\d+\.\d+)"/i),
	'ej-technologies.JProfiler.15': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ej-technologies.com/jprofiler/changelog',
			regex: /id="(?<version>15(?:\.\d+)+)"/i,
		},
		urls: [
			'https://download.ej-technologies.com/jprofiler/jprofiler_windows-x64_{version|.|_}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{captures.version}',
		},
	}),
	'ej-technologies.JProfiler.15.Agent': jProfiler(/Release (15\.\d+\.\d+)/i),
};
