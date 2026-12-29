export default {
	'CodeBlocks.CodeBlocks': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.codeblocks.org/downloads/binaries/',
			regex: /\/Binaries\/(?<version>\d+(?:\.\d+)+)\/Windows\/codeblocks-\d+(?:\.\d+)+-setup\.exe/i,
		},
		urls: [
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/32bit/codeblocks-{version}-32bit-nosetup.zip/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/codeblocks-{version}-nosetup.zip/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/32bit/codeblocks-{version}-32bit-setup-nonadmin.exe/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/32bit/codeblocks-{version}-32bit-setup.exe/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/codeblocks-{version}-setup-nonadmin.exe/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/codeblocks-{version}-setup.exe/download',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.codeblocks.org/changelogs/{version}/',
		},
	}),
	'CodeBlocks.CodeBlocks.MinGW': defineShard({
		strategy: 'sourceforge',
		sourceforge: {
			method: 'rss',
			project: 'codeblocks',
			file: 'codeblocks-{version}mingw-setup.exe',
		},
		urls: [
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/32bit/codeblocks-{version}mingw-32bit-nosetup.zip/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/codeblocks-{version}mingw-nosetup.zip/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/32bit/codeblocks-{version}mingw-32bit-setup.exe/download',
			'https://sourceforge.net/projects/codeblocks/files/Binaries/{version}/Windows/codeblocks-{version}mingw-setup.exe/download',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.codeblocks.org/changelogs/{version}/',
		},
	}),
};
