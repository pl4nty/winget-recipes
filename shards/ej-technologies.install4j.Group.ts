export default {
	'ej-technologies.install4j.9': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.ej-technologies.com/install4j/changelog',
			regex: /id="(9\.\d+\.\d+)"/i,
		},
		urls: [
			'https://download.ej-technologies.com/install4j/install4j_windows-x64_{version|.|_}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ej-technologies.com/install4j/changelog#{version}',
		},
	}),
	'ej-technologies.install4j.10': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.ej-technologies.com/install4j/changelog',
			regex: /id="(10\.\d+\.\d+)"/i,
		},
		urls: [
			'https://download.ej-technologies.com/install4j/install4j_windows-x64_{version|.|_}.exe',
			'https://download.ej-technologies.com/install4j/install4j_windows-arm64_{version|.|_}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ej-technologies.com/install4j/changelog#{version}',
		},
	}),
};
