function desktop(regex: RegExp, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.jamovi.org/releases.html',
			regex,
		},
		version: `{version}.0${name}`,
		urls: [
			`https://archives.jamovi.org/jamovi-{version}.0${name}-win-x64.exe`,
			`https://archives.jamovi.org/jamovi-{version}.0${name}-win-x64.msix`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.jamovi.org/releases.html',
		},
	});
}

export default {
	'Jamovi.Desktop.Current': desktop(/font-bold">\s*(?<version>\d+\.\d+)\s*</i, '.0'),
	'Jamovi.Desktop.Solid': desktop(
		/>\s*Solid\s*<\/span>\s*<span[^>]*>\s*\d+ releases\s*<\/span>[\s\S]{0,1500}?font-bold">\s*(\d+\.\d+\.\d+)\s*<\/span>/i,
		'',
	),
};
