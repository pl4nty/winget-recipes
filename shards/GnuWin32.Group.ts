function gnuWin32(path: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://sourceforge.net/projects/gnuwin32/rss?path=/${path}`,
			regex: new RegExp(
				String.raw`\/gnuwin32\/files\/${path}\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/${path}-\k<version>\.exe\/download`,
				'i',
			),
		},
		urls: [
			{
				url: `https://sourceforge.net/projects/gnuwin32/files/${path}/{version}/${path}-{version}.exe/download`,
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://gnuwin32.sourceforge.net/packages/${path}.htm`,
		},
	});
}

function gnuWin32PageMatch(path: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://sourceforge.net/projects/gnuwin32/rss?path=/${path}`,
			regex: new RegExp(
				String.raw`\/gnuwin32\/files\/${path}\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/${path}-\k<version>-setup\.exe\/download`,
				'i',
			),
		},
		urls: [
			`https://sourceforge.net/projects/gnuwin32/files/${path}/{version}/${path}-{version}-setup.exe/download`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://gnuwin32.sourceforge.net/packages/${path}.htm`,
		},
	});
}

function gnuWin32PageMatch2(path: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://sourceforge.net/projects/gnuwin32/rss?path=/${path}`,
			regex: new RegExp(
				String.raw`\/gnuwin32\/files\/${path}\/(?<dir>[^/]+)\/(?<file>${path}-(?<version>\d+(?:\.\d+)+(?:-\d+)?)(?:-setup)?\.exe)\/download`,
				'i',
			),
		},
		urls: [
			`https://sourceforge.net/projects/gnuwin32/files/${path}/{captures.dir}/{captures.file}/download`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://gnuwin32.sourceforge.net/packages/${path}.htm`,
		},
	});
}

export default {
	'GnuWin32.Cpio': gnuWin32PageMatch2('cpio'),
	'GnuWin32.DiffUtils': gnuWin32('diffutils'),
	'GnuWin32.FindUtils': gnuWin32('findutils'),
	'GnuWin32.Gperf': gnuWin32('gperf'),
	'GnuWin32.Grep': gnuWin32PageMatch('grep'),
	'GnuWin32.Gzip': gnuWin32PageMatch2('gzip'),
	'GnuWin32.Tree': gnuWin32PageMatch('tree'),
	'GnuWin32.UnZip': gnuWin32('unzip'),
	'GnuWin32.Zip': gnuWin32PageMatch('zip'),
};
