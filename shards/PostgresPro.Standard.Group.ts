function standard(major: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://repo.postgrespro.ru/win/64/',
			regex: new RegExp(String.raw`PostgreSQL_(${major}\.\d+)_64bit_Setup\.exe"`, 'i'),
		},
		urls: ['https://repo.postgrespro.ru/win/64/PostgreSQL_{version}_64bit_Setup.exe'],
		releaseNotes: {
			releaseNotesUrl: `https://postgrespro.ru/docs/postgrespro/${major}/release`,
		},
	});
}

export default {
	'PostgresPro.Standard.13': standard('13'),
	'PostgresPro.Standard.14': standard('14'),
	'PostgresPro.Standard.15': standard('15'),
	'PostgresPro.Standard.17': standard('17'),
};
