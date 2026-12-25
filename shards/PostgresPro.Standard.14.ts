export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://repo.postgrespro.ru/win/64/',
		regex: /PostgreSQL_(14\.\d+)_64bit_Setup\.exe"/i,
	},
	urls: ['https://repo.postgrespro.ru/win/64/PostgreSQL_{version}_64bit_Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://postgrespro.ru/docs/postgrespro/14/release',
	},
});
