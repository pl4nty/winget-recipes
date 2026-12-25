export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ams-photo-software.com/photo-calendar-maker/',
		regex: /<div class="program-title">Photo Calendar Maker (\d+\.\d+)<\/div>/i,
	},
	urls: ['https://ams-photo-software.com/install/CalendarCreatorAMS.exe'],
	replace: true,
});
